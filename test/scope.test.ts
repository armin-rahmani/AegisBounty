import test from "node:test";
import assert from "node:assert/strict";
import { evaluateHostnameScope, hostMatches, isBlockedHostname } from "../src/scope.js";

test("exact host rules do not match deceptive suffixes", () => {
  assert.equal(hostMatches("example.com", "example.com"), true);
  assert.equal(hostMatches("evil-example.com", "example.com"), false);
  assert.equal(hostMatches("sub.example.com", "example.com"), false);
});

test("wildcards match subdomains but not the apex", () => {
  assert.equal(hostMatches("api.example.com", "*.example.com"), true);
  assert.equal(hostMatches("a.b.example.com", "*.example.com"), true);
  assert.equal(hostMatches("example.com", "*.example.com"), false);
  assert.equal(hostMatches("notexample.com", "*.example.com"), false);
});

test("blocks private, loopback, link-local, and reserved IPv4", () => {
  for (const host of ["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.10.2", "100.64.0.1", "224.0.0.1"]) {
    assert.equal(isBlockedHostname(host), true, host);
  }
  assert.equal(isBlockedHostname("8.8.8.8"), false);
});

test("blocks local names and non-public IPv6 literals", () => {
  for (const host of ["localhost", "printer.local", "::1", "fc00::1", "fe80::1", "ff02::1", "::ffff:127.0.0.1", "2001:db8::1"]) {
    assert.equal(isBlockedHostname(host), true, host);
  }
  assert.equal(isBlockedHostname("2606:4700:4700::1111"), false);
});

test("explicit exclusions override allowed rules", () => {
  const decision = evaluateHostnameScope("api.example.com", ["*.example.com"], ["api.example.com"]);
  assert.equal(decision.eligible, false);
  assert.match(decision.reason, /excluded-host/i);
});

test("out-of-scope hosts remain contextual decisions", () => {
  const decision = evaluateHostnameScope("other.example.net", ["*.example.com"]);
  assert.equal(decision.eligible, false);
  assert.match(decision.reason, /No matching/);
});

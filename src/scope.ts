import { isIP } from "node:net";

function ipv6ToBigInt(input: string): bigint | null {
  const value = input.toLowerCase().split("%")[0];
  if (isIP(value) !== 6) return null;
  const halves = value.split("::");
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const groups = halves.length === 2
    ? [...left, ...Array(8 - left.length - right.length).fill("0"), ...right]
    : left;
  if (groups.length !== 8) return null;
  return groups.reduce((total, group) => (total << 16n) | BigInt(parseInt(group || "0", 16)), 0n);
}

function ipv4IsNonPublic(host: string): boolean {
  if (isIP(host) !== 4) return false;
  const [a, b, c] = host.split(".").map(Number);
  return a === 0 || a === 10 || a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 168 || (b === 0 && c === 0) || (b === 0 && c === 2))) ||
    (a === 198 && (b === 18 || b === 19 || b === 51)) ||
    (a === 203 && b === 0 && c === 113) ||
    a >= 224;
}

/** Blocks local names, non-public IPv4, and non-global/documentation IPv6 literals. */
export function isBlockedHostname(input: string): boolean {
  const host = input.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (!host || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    return true;
  }
  if (ipv4IsNonPublic(host)) return true;

  if (isIP(host) === 6) {
    const address = ipv6ToBigInt(host);
    if (address === null) return true;
    const mappedPrefix = BigInt("0xffff") << 32n;
    if ((address >> 32n) === mappedPrefix) {
      const mapped = Number(address & 0xffffffffn);
      const ipv4 = [mapped >>> 24, (mapped >>> 16) & 255, (mapped >>> 8) & 255, mapped & 255].join(".");
      return ipv4IsNonPublic(ipv4);
    }
    const globalUnicastStart = BigInt("0x20000000000000000000000000000000");
    const globalUnicastEnd = BigInt("0x3fffffffffffffffffffffffffffffff");
    const documentation = BigInt("0x20010db8000000000000000000000000");
    const documentationEnd = BigInt("0x20010db8ffffffffffffffffffffffff");
    return address < globalUnicastStart || address > globalUnicastEnd ||
      (address >= documentation && address <= documentationEnd);
  }
  return false;
}

export function hostMatches(hostname: string, rule: string): boolean {
  const candidate = hostname.toLowerCase().replace(/\.$/, "");
  const normalizedRule = rule.toLowerCase().trim().replace(/\.$/, "");
  if (!normalizedRule || normalizedRule.includes("/") || normalizedRule.includes(":")) return false;
  if (normalizedRule.startsWith("*.")) {
    const suffix = normalizedRule.slice(2);
    return Boolean(suffix) && candidate !== suffix && candidate.endsWith("." + suffix);
  }
  return candidate === normalizedRule;
}

export type ScopeDecision = {
  eligible: boolean;
  hostname: string;
  reason: string;
};

export function evaluateHostnameScope(
  hostname: string,
  allowedHosts: string[],
  excludedHosts: string[] = [],
): ScopeDecision {
  const normalizedHost = hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  if (isBlockedHostname(normalizedHost)) {
    return { eligible: false, hostname: normalizedHost, reason: "Private, local, or reserved destinations are blocked." };
  }
  if (excludedHosts.some((rule) => hostMatches(normalizedHost, rule))) {
    return { eligible: false, hostname: normalizedHost, reason: "An explicit excluded-host rule takes precedence." };
  }
  const eligible = allowedHosts.some((rule) => hostMatches(normalizedHost, rule));
  return {
    eligible,
    hostname: normalizedHost,
    reason: eligible ? "Exact host or permitted subdomain match." : "No matching in-scope hostname rule.",
  };
}

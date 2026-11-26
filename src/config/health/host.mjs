import { isIP } from "node:net";

function getHealthHost(environment = process.env) {
  const host = environment.HEALTH_HOST?.trim();
  if (!host) return "127.0.0.1";
  if (host === "localhost" || host === "::1" || (isIP(host) === 4 && host.startsWith("127."))) {
    return host;
  }
  if (host === "0.0.0.0" && environment.HEALTH_DOCKER === "true") return host;
  return "127.0.0.1";
}

export default getHealthHost;

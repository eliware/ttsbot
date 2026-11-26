function getHealthPort(environment = process.env) {
  const value = environment.HEALTH_PORT;
  if (value == null || String(value).trim() === "") return 3040;
  const text = String(value).trim();
  if (!/^\d+$/.test(text)) return 3040;
  const port = Number(text);
  return Number.isInteger(port) && port <= 65535 ? port : 3040;
}

export default getHealthPort;

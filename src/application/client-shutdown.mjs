function replaceClientShutdown(client, shutdownApp) {
  const discordShutdown = client.shutdown.bind(client);
  client.shutdown = shutdownApp;
  return discordShutdown;
}

export default replaceClientShutdown;

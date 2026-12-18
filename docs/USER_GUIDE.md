# ttsbot User Guide

This guide explains how to configure, run, and operate ttsbot. The bot reads messages from one linked Discord text channel and speaks them in a voice channel through OpenAI text-to-speech.

## Requirements

- Node.js 26 or newer and npm.
- A Discord application with a bot user and an application command.
- An OpenAI API key with access to text-to-speech.
- A Discord server where the bot can read messages, answer commands, and connect to and speak in voice channels.
- The Message Content privileged intent enabled for the Discord application.

## Discord access

Invite the bot with the `bot` and `applications.commands` OAuth scopes. Grant these channel permissions:

- View Channels.
- Send Messages, so the bot can answer slash commands.
- Connect and Speak in the target voice channel.

Enable the Message Content privileged intent in the Discord Developer Portal. The bot also uses the Guilds, Guild Messages, and Guild Voice States intents. Discord may require approval for privileged intents in larger applications.

## Configure the bot

Copy `.env.example` to `.env`. Set the required values and adjust optional values as needed.

| Variable               | Required | Default     | Purpose                                                                             |
| ---------------------- | -------- | ----------- | ----------------------------------------------------------------------------------- |
| `DISCORD_CLIENT_ID`    | Yes      | None        | Discord application ID.                                                             |
| `DISCORD_TOKEN`        | Yes      | None        | Secret bot token.                                                                   |
| `OPENAI_API_KEY`       | Yes      | None        | Secret OpenAI API key.                                                              |
| `HEALTH_PORT`          | No       | `3040`      | Port for the health and readiness endpoints.                                        |
| `HEALTH_HOST`          | No       | `127.0.0.1` | Address for the health server. Non-loopback values work only in the Docker image.   |
| `TTS_JITTER_BUFFER_MS` | No       | `200`       | Audio prebuffer in milliseconds, from 0 through 1000.                               |
| `LOG_LEVEL`            | No       | `info`      | Logging level. Use `error`, `warn`, `info`, `http`, `verbose`, `debug`, or `silly`. |

The bot exits before startup when a required value is missing. The application ID is not a secret. Keep the bot token and API key outside version control. The included `.gitignore` excludes `.env`.

The bot uses the official OpenAI JavaScript SDK. It streams PCM audio from the OpenAI audio endpoint into the Discord voice connection.

Set `LOG_LEVEL` to change logging output. An unsupported value keeps the default level. Debug records include channel, user, queue, request, and timing identifiers. The default level hides these records.

The port parser accepts a full decimal port from `0` to `65535`. It uses `3040` when the value is invalid. Node assigns an available port when `HEALTH_PORT=0`.

The jitter parser reads the leading integer. It limits negative values to 0 and values above 1000 to 1000. Values without an integer prefix become 0. An empty value uses 200.

Direct Node startup listens on loopback. Docker listens on all container interfaces. Use `127.0.0.1` as the published host address. Add network rules for wider access.

## Install and run

For a local Node.js installation, install Python and a C/C++ toolchain. These commands build Opus from source and start the bot.

```sh
npm_config_build_from_source=@discordjs/opus npm ci
npm start
```

In PowerShell, set `$env:npm_config_build_from_source = '@discordjs/opus'` before you run `npm ci`.

The `ttsbot.mjs` entry point loads `.env`, then starts the health server and Discord client. The health server starts before the Discord connection. The readiness endpoint reports `starting` until Discord startup completes.

## Use slash commands

Run these commands in a server where the bot has been invited:

| Command          | Result                                                                                 |
| ---------------- | -------------------------------------------------------------------------------------- |
| `/help`          | Shows localized usage.                                                                 |
| `/join`          | Joins your current voice channel and links the text channel where you ran the command. |
| `/leave`         | Stops playback, disconnects from voice, and clears the guild queue and linked channel. |
| `/voice <voice>` | Sets your voice for the current server.                                                |
| `/skip`          | Stops the current message, then resumes the queue.                                     |
| `/stop`          | Stops the current message and clears the queue.                                        |

Select a voice with `/voice`: `alloy`, `ash`, `coral`, `echo`, `fable`, `nova`, `onyx`, `sage`, or `shimmer`.

Join a voice channel before you run `/join`. The bot rejects `/join` when the caller is not in a voice channel or when the bot has a voice connection in that server. Run `/leave` before linking a different channel.

Discord localizes the `/help` command name and description. The response uses the locale files. If a translation is missing, the response uses English.

## Events

| Event               | Result                                                         |
| ------------------- | -------------------------------------------------------------- |
| `clientReady`       | The bot marks Discord startup as complete.                     |
| `interactionCreate` | The bot runs known slash commands and logs unknown commands.   |
| `messageCreate`     | The bot queues eligible messages from the linked text channel. |

Members who can use application commands can run every listed command. No command requires a special server role. The caller must join a voice channel before using `/join`.

The bot needs View Channels and Send Messages in the linked text channel. It needs View Channels, Connect, and Speak in the voice channel. Message reading requires the Message Content privileged intent.

## Message and voice behavior

The bot speaks nonempty messages from the linked text channel. It ignores bot-authored messages and messages longer than 2,000 characters. It queues messages in first-in, first-out order for each server.

Each server stores a voice selection for each user. The bot keeps selections in memory and removes them at startup. If no selection exists, the bot gives the user a voice with the fewest current users. The bot picks at random when some voices share that count. The default voice fallback is `coral`.

Before each OpenAI request, ttsbot applies the word replacements in `replacements.json`. Each record has `search` and `replace` strings. The bot matches complete words without regard to letter case. The bot applies rules in listed order, and later rules can match text that earlier rules add.

The bot does not expand the `ash`, `kms`, or `kys` terms. Keep valid JSON in that file. The bot loads the list when first needed and caches it until startup.

The bot requests PCM audio from OpenAI. It processes the returned audio as 24 kHz mono input and resamples it to 48 kHz stereo PCM for Discord playback. It retries HTTP 429 and server errors no more than three times, with 250 ms and 500 ms delays. The jitter buffer holds audio until it has buffered the configured number of milliseconds. Set `TTS_JITTER_BUFFER_MS=0` to disable that prebuffer.

## Health and readiness

The HTTP server provides two unauthenticated GET endpoints:

| Path                            | Success response                      | Meaning                            |
| ------------------------------- | ------------------------------------- | ---------------------------------- |
| `/health`                       | HTTP 200 with `{"status":"ok"}`       | The process answers HTTP requests. |
| `/ready`                        | HTTP 200 with `{"status":"ready"}`    | Discord startup completed.         |
| `/ready` before Discord startup | HTTP 503 with `{"status":"starting"}` | Discord startup is incomplete.     |

The server returns HTTP 404 for other GET paths and HTTP 405 for other methods. Direct Node startup listens on `127.0.0.1`. Docker listens on `0.0.0.0` inside the container. Use `127.0.0.1` as the published host address. Add network rules for wider access.

## Run with Docker

Docker downloads the prebuilt Opus binary from the Discord.js GitHub release. The build checks its SHA-256 digest before extraction and verifies audio encoding and decoding.
The image supports only Linux x64 with Node.js 26 and glibc 2.39. The build stops if the binary lacks a matching checksum.
The image includes the locale files that `/help` uses for translated replies.

Build the image from the repository root:

```sh
docker build -t ttsbot:local .
```

Create a local `.env` file with the required settings. Then start the container:

```sh
docker run --rm --name ttsbot --env-file .env -p 127.0.0.1:3040:3040 ttsbot:local
```

The Docker image binds the health server to all container interfaces. Publish the port on a loopback host address to limit access. If `HEALTH_PORT` differs from `3040`, map a host port to the configured container port. For example, run `docker run --rm --name ttsbot --env-file .env -e HEALTH_PORT=9090 -p 127.0.0.1:3040:9090 ttsbot:local`. The container exposes port `3040` by default and runs as the `node` user. The image includes production dependencies and runtime files.

Use a separate Discord bot token for connected tests. Do not start a second client with the production token while the production bot runs.

To check that the image starts without loading credentials, run `docker run --rm --network none ttsbot:local`. The command exits with code 1 and reports missing configuration.

The GHCR package is public, so anyone can pull its published images. The workflow builds on an Ubuntu GitHub runner without a platform matrix. Check the image manifest for its supported architecture. The workflow publishes a version tag that matches `package.json` after validation. Publication does not deploy the image. Record the SHA-256 image digest before deployment.

## Run with systemd

The included `ttsbot.service` expects the repository at `/opt/ttsbot` and settings in `/opt/ttsbot/.env`. Examine the unit before enabling it. The unit runs Node.js with `/opt/ttsbot/bin/ttsbot.mjs` as `root`, applies filesystem restrictions, and restarts the bot after a failure.

After installing the repository and creating the environment file, use:

```sh
sudo systemctl enable --now ttsbot.service
sudo systemctl status ttsbot.service
journalctl -u ttsbot.service -f
```

Start ttsbot after updating code or dependencies:

```sh
sudo systemctl restart ttsbot.service
```

## Troubleshoot

- If startup reports missing configuration, set all three required variables and start ttsbot.
- If `/ready` returns HTTP 503, check that the Discord token and application ID are valid and that Discord startup succeeds.
- If `/join` rejects the request, join a voice channel first or run `/leave` to end an existing connection.
- If messages do not play, check that they came from the linked channel, are not from a bot, and have 2,000 characters or fewer.
- If Discord cannot read user messages, enable the Message Content privileged intent and grant channel read access.
- If voice requests fail, check the OpenAI API key, account access, and application logs.
- If the health server cannot start, check if a different process uses `HEALTH_PORT`.

## Stop and restore

Use `/stop` to stop playback and empty the server queue. Use `/leave` to stop playback, disconnect, and remove the channel link. At shutdown, ttsbot marks readiness false, closes the health server, stops audio, disconnects voice sessions, and closes Discord.

User voice settings are not persisted. Users can run `/voice` again after startup. To restore a prior deployment, use its repository revision or image digest. For source deployments, install matching dependencies, then start the application.

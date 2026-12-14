# [![eliware.org](https://eliware.org/logos/brand.png)](https://discord.gg/M6aTR9eTwN)

## @eliware/ttsbot [![License](https://img.shields.io/github/license/eliware/ttsbot)](https://github.com/eliware/ttsbot/blob/main/LICENSE) [![CI](https://github.com/eliware/ttsbot/actions/workflows/ci.yaml/badge.svg)](https://github.com/eliware/ttsbot/actions/workflows/ci.yaml)

Reads messages from a configured Discord text channel and speaks them in a voice channel using OpenAI text-to-speech.

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Setup](#setup)
- [Usage](#usage)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [Configuration](#configuration)
- [Commands](#commands)
- [Events](#events)
- [Intents and permissions](#intents-and-permissions)
- [Support](#support)
- [Links](#links)
- [License](#license)

## Features

ttsbot reads messages from one linked Discord text channel and speaks them in a voice channel with OpenAI text-to-speech.

## Requirements

Use Node.js 26 or later. Create a Discord application. Request an OpenAI API key. Enable the Message Content privileged intent.

## Setup

Copy `.env.example` to `.env`. Set the required credentials. Install dependencies as shown in the [user guide](docs/USER_GUIDE.md#install-and-run). Run `npm start`.

## Usage

Invite the bot with the `bot` and `applications.commands` scopes. Use `/join` from a voice channel to link it to the current text channel.
Read the [user guide](docs/USER_GUIDE.md) for setup, configuration, commands, and operation. Read [release notes](RELEASE_NOTES.md) for version history.

Build a local container with `docker build -t ttsbot:local .`. Read the Docker and systemd instructions in the [user guide](docs/USER_GUIDE.md).
The GHCR package is public. Check its manifest for supported architectures. Publication does not deploy. Record the image digest before deployment.

## Development

Read [AGENTS.md](AGENTS.md) before changing repository files. Find user documents in [docs/README.md](docs/README.md).
Read maintained rules in [specs/README.md](specs/README.md).

## Testing

Run `npm test` for aggregate validation. Run `npm run lint`, `npm run audit`, or `npm run format:check` for focused checks.

## Troubleshooting

Check the [user guide troubleshooting section](docs/USER_GUIDE.md#troubleshoot) for configuration, Discord, audio, and health problems.

## Security

Keep `DISCORD_TOKEN` and `OPENAI_API_KEY` out of Git. The health server has no authentication.
Direct Node startup listens on loopback. Docker listens inside its container. Map published host ports to loopback. Use network rules to control wider access.

## Configuration

Set `DISCORD_CLIENT_ID`, `DISCORD_TOKEN`, and `OPENAI_API_KEY` before startup. The [user guide](docs/USER_GUIDE.md#configure-the-bot) lists all environment variables, defaults, and valid ranges.

## Commands

Use `/help`, `/join`, `/leave`, `/voice`, `/skip`, and `/stop`.
Read [command descriptions](docs/USER_GUIDE.md#use-slash-commands) for behavior and options.
The [user guide](docs/USER_GUIDE.md#discord-access) lists command access, event behavior, intents, and required permissions.

## Events

The bot handles Discord client readiness, slash command interactions, and server messages. It ignores bot messages, messages outside the linked text channel, and messages longer than 2,000 characters.

## Intents and permissions

Enable the Guilds, Guild Messages, Message Content, and Guild Voice States intents.
Grant View Channels and Send Messages in the text channel.
Grant Connect and Speak in the voice channel.

## Support

For help, questions, or to chat with the author and community, visit:

[![Discord](https://eliware.org/logos/discord_96.png)](https://discord.gg/M6aTR9eTwN)[![eliware.org](https://eliware.org/logos/eliware_96.png)](https://discord.gg/M6aTR9eTwN)

**[eliware.org on Discord](https://discord.gg/M6aTR9eTwN)**

## Links

- [Home Page](https://eliware.org)
- [GitHub Org](https://github.com/eliware)
- [GitHub Repo](https://github.com/eliware/ttsbot)
- [Bug Reports](https://github.com/eliware/ttsbot/issues)
- [Discord](https://discord.gg/M6aTR9eTwN)

## License

[MIT © Eliware](LICENSE)

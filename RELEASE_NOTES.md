# Release Notes

## 21.0.0 — 2026-12-19

### Changed

- Update the Eliware runtime packages to 21.0.0.
- Update the OpenAI JavaScript SDK to 7.79.0.

## 20.1.0 — 2026-12-16

### Changed

- Update the OpenAI JavaScript SDK to 7.77.0 and the Eliware runtime packages to 20.1.0.
- Update the test package and scope the `glob` and `minimatch` overrides to its dependencies.

## 19.0.1 — 2026-12-16

### Changed

- Update the OpenAI JavaScript SDK to 7.75.0.
- Refresh the dependency lockfile.
- Docker verifies and installs the prebuilt Opus binary for Linux x64 without a compiler. The repository no longer forces source builds through `.npmrc`.

### Fixed

- Include locale files in Docker images so `/help` returns translated responses.

### Security

- Use the Mapbox installer for Opus to remove `rimraf` and `glob` from production dependencies (GHSA-c6wh-w8c3-cv3g).

## 19.0.0 — 2026-12-14

### Changed

- Update dependencies and refresh the lockfile.
- Build Opus from source so its installer works with the patched tar release.
- Use the official OpenAI JavaScript SDK for streamed text-to-speech requests.

## 15.2.0 — 2026-11-26

### Changed

- Update dependencies and refresh the lockfile. Require Node.js 26 or newer.
- Use the Eliware CentOS Stream 10 Node.js 26 image for container builds.
- Show registered slash command names in localized `/help` replies. Expand the user guide with command, event, permission, and deployment details.
- Listen on loopback by default outside the Docker image. Validate configured health hosts and ports.
- Refine voice assignment so users receive a least-used voice, with saved assignments included in usage counts.

### Fixed

- Keep voice names and common self-harm abbreviations unchanged during text-to-voice replacement. Match replacement words at Unicode-aware boundaries.
- Limit message processing to 2,000 characters and use submitted text when replacement processing fails.
- Keep queued messages moving after playback failures. Prevent stale queue recovery from restarting work after `/stop`.
- Clean up playback, voice connection, and startup resources when setup or shutdown fails.
- Prevent OpenAI TTS calls and retries from continuing after a user skips or stops playback.

## 15.1.2 — 2026-11-12

### Changed

- Update outdated dependencies and refresh the lockfile.

## 15.1.1 — 2026-11-05

### Changed

- Update Discord.js to 14.28.1 and the resampler to 15.1.0. Refresh the dependency lockfile.
- Remove direct OpenAI and oxlint dependencies and the obsolete `test:gaps` script.
- Localize `/help` command names, descriptions, and replies for supported Discord languages.
- Apply supported `LOG_LEVEL` values at startup.
- Add playback stream diagnostics and document setup, configuration, health checks, Docker, and systemd use.
- Use loopback as the default health address in Node. Configure the container network address explicitly.
- Limit health and readiness routes to GET requests.
- Update the systemd launch command.

### Fixed

- Keep playback active for ten seconds during temporary TTS stream gaps.
- Prevent long messages from cutting off during audio playback.
- Continue playback after TTS stream errors and release audio resources when setup fails.
- Keep queued messages moving after playback or stream errors. Drop messages added while `/stop` waits.
- Prevent duplicate voice connections for `/join` requests at once.
- Clean audio state for guilds with no Discord cache entry.
- Save a user's voice selection before updating memory.
- Ignore stale voice assignments and bound voice selection at random values of one.
- Retry replacement reads after a file error. Do not cache failed reads.
- Make fewer copies while the audio buffer fills.
- Log the chosen health address and channel IDs for ignored interactions.

## 15.1.0 — 2026-11-01

### Added

- Add a user guide for installation, Discord permissions, configuration, commands, Docker, systemd, health checks, and troubleshooting.
- Add Ubuntu CI validation and a Knit deployment workflow.
- Add versioned GHCR image publishing with package-version checks and image digest verification.
- Add locale metadata for Discord commands.
- Add maintained repository specifications and the MIT license.

### Changed

- Set the default health port to `3040` in the environment example, application, and container.
- Rename the package to `@eliware/ttsbot` and set its version to `15.1.0`.
- Use `eliware-test` for aggregate validation, formatting, linting, and dependency audits.
- Update dependencies and override `minimatch` and `tar` with patched releases.
- Move the executable launcher into `bin/`.
- Split startup, Discord events, commands, audio processing, TTS queue handling, replacement rules, and health handling into focused modules.
- Add locale metadata and help catalogs for supported Discord locales.

### Fixed

- Clean up audio and response resources after failed TTS requests.
- Check full Git history in CI so release validation can read tags.
- Verify readiness after Discord startup and mark the bot unready during shutdown.

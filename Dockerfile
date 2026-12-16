# syntax=docker/dockerfile:1.7
FROM ghcr.io/eliware/centos10-node26:latest

ENV NODE_ENV=production \
    HEALTH_PORT=3040 \
    HEALTH_HOST=0.0.0.0 \
    HEALTH_DOCKER=true

USER root
WORKDIR /opt/ttsbot

COPY package*.json ./
RUN chown node:node /opt/ttsbot
USER node
RUN npm ci --omit=dev --ignore-scripts \
    && npm cache clean --force

# Mapbox leaves {libc_version} in the Opus path. Resolve it before loading the native module.
RUN node --input-type=module <<'NODE'
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { createHash } = require("node:crypto");
const { mkdirSync, writeFileSync, unlinkSync } = require("node:fs");
const { dirname, join } = require("node:path");
const { execFileSync } = require("node:child_process");
const manifest = require.resolve("@discordjs/opus/package.json");
const pkg = require(manifest);
const { version } = pkg;
const libc = process.report.getReport().header.glibcVersionRuntime;
const target = `node-v${process.versions.modules}-napi-v3-linux-${process.arch}-glibc-${libc}`;
const asset = `opus-v${version}-${target}.tar.gz`;
const checksums = {
  "opus-v0.11.0-node-v147-napi-v3-linux-x64-glibc-2.39.tar.gz": "fdf46a714fb603440815546b9b75167183542be730e1d5722810d2e2b6a9fd30",
  "opus-v0.11.0-node-v147-napi-v3-linux-arm64-glibc-2.39.tar.gz": "e877d8c5fb6656bdff733a5eb60d7976c86a7bad009937893680908b25e08786",
};
if (!checksums[asset]) throw new Error(`No approved SHA-256 for ${asset}`);
const url = `https://github.com/discordjs/opus/releases/download/v${version}/${asset}`;
const data = execFileSync("curl", ["-fsSL", "--retry", "3", "--proto", "=https", url], { maxBuffer: 16 * 1024 * 1024 });
if (createHash("sha256").update(data).digest("hex") !== checksums[asset]) throw new Error(`Invalid SHA-256 for ${asset}`);
pkg.binary.module_path = pkg.binary.module_path.replace("{libc_version}", libc);
writeFileSync(manifest, JSON.stringify(pkg));
const cwd = join(dirname(manifest), "prebuild", target);
mkdirSync(cwd, { recursive: true });
const file = "/tmp/opus.tgz";
writeFileSync(file, data, { flag: "wx" });
await require("tar").x({ file, cwd, strip: 1 });
unlinkSync(file);
const codec = new (require("@discordjs/opus").OpusEncoder)(48000, 2);
if (codec.decode(codec.encode(Buffer.alloc(3840))).length !== 3840) throw new Error("Opus check failed");
console.log("Verified", asset);
NODE

COPY --chown=node:node commands ./commands
COPY --chown=node:node events ./events
COPY --chown=node:node src ./src
COPY --chown=node:node bin ./bin
COPY --chown=node:node replacements.json ./

USER node
EXPOSE 3040
CMD ["node", "bin/ttsbot.mjs"]

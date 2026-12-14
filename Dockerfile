# syntax=docker/dockerfile:1.7
FROM ghcr.io/eliware/centos10-node26:latest

ENV NODE_ENV=production \
    HEALTH_PORT=3040 \
    HEALTH_HOST=0.0.0.0 \
    HEALTH_DOCKER=true

USER root
WORKDIR /opt/ttsbot

RUN dnf install -y \
        gcc-c++ \
        make \
        ca-certificates \
        pkgconf-pkg-config \
        python3-devel \
    && dnf clean all \
    && rm -rf /var/cache/dnf

COPY package*.json ./
RUN chown node:node /opt/ttsbot
USER node
RUN npm_config_build_from_source=@discordjs/opus npm ci --omit=dev \
    && npm cache clean --force

COPY --chown=node:node commands ./commands
COPY --chown=node:node events ./events
COPY --chown=node:node src ./src
COPY --chown=node:node bin ./bin
COPY --chown=node:node replacements.json ./

USER node
EXPOSE 3040
CMD ["node", "bin/ttsbot.mjs"]

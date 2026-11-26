import {
  joinVoiceChannel,
  getVoiceConnection,
  entersState,
  VoiceConnectionStatus,
} from "@discordjs/voice";
import __moduleDefault52 from "../tts/assignment-state.mjs";
const ensureAssignmentState = __moduleDefault52;
import __moduleDefault53 from "./connection-state.mjs";
const setGuildVoiceConnection = __moduleDefault53;
import __moduleDefault54 from "./join-failure.mjs";
const handleJoinFailure = __moduleDefault54;

const loadGuildState = async (guildId) => (await import("../tts/state.mjs")).default(guildId);

function createJoinAction({
  log,
  getConnection = getVoiceConnection,
  joinConnection = joinVoiceChannel,
  waitForState = entersState,
  connectionStatus = VoiceConnectionStatus,
  getGuildState = loadGuildState,
}) {
  return async function join(interaction) {
    const guildId = interaction.guildId;
    log.debug("Join command started", {
      guildId,
      userId: interaction.user?.id,
      channelId: interaction.channelId,
    });
    const voiceChannel = interaction.member?.voice?.channel;
    if (!voiceChannel) {
      log.debug("Join rejected: user not in voice channel", {
        guildId,
        userId: interaction.user?.id,
      });
      return interaction.reply({
        content: "You must be in a voice channel for me to join.",
        flags: 64,
      });
    }
    await interaction.deferReply();
    if (getConnection(guildId)) {
      log.debug("Join rejected: already connected", { guildId });
      return interaction.editReply({
        content: "I am already connected. Use /leave to disconnect first.",
      });
    }
    const state = await getGuildState(guildId);
    if (getConnection(guildId)) {
      log.debug("Join rejected: already connected", { guildId });
      return interaction.editReply({
        content: "I am already connected. Use /leave to disconnect first.",
      });
    }
    log.debug("Joining Discord voice channel", {
      guildId,
      channelId: voiceChannel.id,
      textChannelId: interaction.channelId,
    });
    const connection = joinConnection({
      channelId: voiceChannel.id,
      guildId,
      adapterCreator: voiceChannel.guild.voiceAdapterCreator,
    });
    try {
      setGuildVoiceConnection(state, connection, interaction.channelId);
      ensureAssignmentState(state);
      connection.subscribe(state.player);
      await waitForState(connection, connectionStatus.Ready, 15_000);
      log.debug("Discord voice channel ready", { guildId, channelId: voiceChannel.id });
      await interaction.editReply({
        content: `Joined ${voiceChannel.name} and linked to this text channel for TTS.`,
      });
      log.debug("Join command completed", { guildId, voiceChannelId: voiceChannel.id });
    } catch (error) {
      await handleJoinFailure({ error, connection, state, interaction, log });
    }
  };
}

export default createJoinAction;

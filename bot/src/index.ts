import "dotenv/config";
import { Client, Events, GatewayIntentBits, REST, Routes, SlashCommandBuilder } from "discord.js";

const token = process.env.DISCORD_BOT_TOKEN;
const guildId = process.env.DISCORD_GUILD_ID;
if (!token || !guildId) throw new Error("Set DISCORD_BOT_TOKEN and DISCORD_GUILD_ID in bot/.env");

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });
const commands = [
  new SlashCommandBuilder().setName("portal").setDescription("Get the staff portal link"),
  new SlashCommandBuilder().setName("staffhelp").setDescription("Show staff portal commands"),
].map(command => command.toJSON());

client.once(Events.ClientReady, async ready => {
  console.log(`Staff Portal bot online as ${ready.user.tag}`);
  const rest = new REST({ version: "10" }).setToken(token);
  await rest.put(Routes.applicationGuildCommands(ready.user.id, guildId), { body: commands });
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;
  const portal = process.env.PORTAL_URL ?? "https://your-portal.vercel.app";
  if (interaction.commandName === "portal") {
    await interaction.reply({ content: `Open the Staff Portal: ${portal}`, ephemeral: true });
  } else if (interaction.commandName === "staffhelp") {
    await interaction.reply({ content: "Use /portal to open the staff workspace. Staff account provisioning is not enabled yet.", ephemeral: true });
  }
});

client.on(Events.GuildMemberUpdate, async (before, after) => {
  const added = after.roles.cache.filter(role => !before.roles.cache.has(role.id));
  if (added.size) console.log(`Role update for ${after.user.tag}: added ${added.map(role => role.name).join(", ")}`);
  // TODO: securely sync approved Discord role IDs to the portal using a server-only endpoint.
});

client.login(token);

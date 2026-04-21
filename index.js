require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const prefix = '!';

client.on('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  if (!message.content.startsWith(prefix) || message.author.bot) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  if (command === 'ping') {
    message.reply('Pong!');
  } else if (command === 'createchannel') {
    if (!message.member.permissions.has('MANAGE_CHANNELS')) {
      return message.reply('You do not have permission to create channels.');
    }
    const channelName = args.join(' ');
    if (!channelName) return message.reply('Please provide a channel name.');
    try {
      const channel = await message.guild.channels.create({
        name: channelName,
        type: 0, // text channel
      });
      message.reply(`Created channel: ${channel}`);
    } catch (error) {
      message.reply('Error creating channel.');
      console.error(error);
    }
  } else if (command === 'createrole') {
    if (!message.member.permissions.has('MANAGE_ROLES')) {
      return message.reply('You do not have permission to create roles.');
    }
    const roleName = args.join(' ');
    if (!roleName) return message.reply('Please provide a role name.');
    try {
      const role = await message.guild.roles.create({
        name: roleName,
        color: 'BLUE',
      });
      message.reply(`Created role: ${role}`);
    } catch (error) {
      message.reply('Error creating role.');
      console.error(error);
    }
  } else if (command === 'createguild') {
    if (args.length < 2) return message.reply('Usage: !createguild <template_code> <guild_name>');
    const templateCode = args[0];
    const guildName = args.slice(1).join(' ');
    try {
      const guild = await client.guilds.create({
        name: guildName,
        template: templateCode,
      });
      message.reply(`Created guild: ${guild.name}`);
    } catch (error) {
      message.reply('Error creating guild from template.');
      console.error(error);
    }
  }
});

client.login(process.env.TOKEN);

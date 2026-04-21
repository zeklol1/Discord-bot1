require('dotenv').config();

const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

const prefix = '!';
const ticketChannels = new Set();

client.on('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
  if (!message.content.startsWith(prefix) || message.author.bot) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  try {
    if (command === 'ping') {
      message.reply('Pong!');
    } 
    else if (command === 'createchannel') {
      if (!message.member.permissions.has('MANAGE_CHANNELS')) {
        return message.reply('You do not have permission to create channels.');
      }
      const channelName = args.join(' ');
      if (!channelName) return message.reply('Please provide a channel name.');
      const channel = await message.guild.channels.create({
        name: channelName,
        type: ChannelType.GuildText,
      });
      message.reply(`✅ Created channel: ${channel}`);
    } 
    else if (command === 'createrole') {
      if (!message.member.permissions.has('MANAGE_ROLES')) {
        return message.reply('You do not have permission to create roles.');
      }
      const roleName = args.join(' ');
      if (!roleName) return message.reply('Please provide a role name.');
      const role = await message.guild.roles.create({
        name: roleName,
        color: 'BLUE',
      });
      message.reply(`✅ Created role: ${role.name}`);
    }
    else if (command === 'template') {
      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('Welcome to Our Server!')
        .setDescription('We\'re glad you\'re here.')
        .addFields(
          { name: 'Rules', value: '1. Be respectful\n2. No spam\n3. Have fun!' },
          { name: 'Support', value: 'Need help? Use `!ticket` to create a support ticket.' }
        )
        .setTimestamp();
      message.channel.send({ embeds: [embed] });
      message.reply('✅ Template posted!');
    }
    else if (command === 'ticket') {
      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('Support Ticket System')
        .setDescription('Click the button below to create a support ticket.')
        .setTimestamp();
      
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('create_ticket')
          .setLabel('Create Ticket')
          .setStyle(ButtonStyle.Primary)
      );
      
      message.channel.send({ embeds: [embed], components: [row] });
      message.reply('✅ Ticket system posted!');
    }
    else if (command === 'embed') {
      const title = args[0] || 'Embed Title';
      const description = args.slice(1).join(' ') || 'This is an embed.';
      
      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle(title)
        .setDescription(description)
        .setTimestamp();
      
      message.channel.send({ embeds: [embed] });
      message.reply('✅ Embed sent!');
    }
  } catch (error) {
    console.error(error);
    message.reply('❌ An error occurred while executing that command.');
  }
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === 'create_ticket') {
    try {
      const category = interaction.guild.channels.cache.find(c => c.name === 'tickets');
      
      const ticketChannel = await interaction.guild.channels.create({
        name: `ticket-${interaction.user.username}`,
        type: ChannelType.GuildText,
        parent: category?.id,
        permissionOverwrites: [
          {
            id: interaction.guild.id,
            deny: ['ViewChannel'],
          },
          {
            id: interaction.user.id,
            allow: ['ViewChannel', 'SendMessages'],
          },
        ],
      });

      const closeButton = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('close_ticket')
          .setLabel('Close Ticket')
          .setStyle(ButtonStyle.Danger)
      );

      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle(`Ticket for ${interaction.user.username}`)
        .setDescription('Our team will assist you shortly. Click "Close Ticket" when done.')
        .setTimestamp();

      await ticketChannel.send({ embeds: [embed], components: [closeButton] });
      await interaction.reply({ content: `✅ Ticket created: ${ticketChannel}`, ephemeral: true });
    } catch (error) {
      console.error(error);
      await interaction.reply({ content: '❌ Error creating ticket.', ephemeral: true });
    }
  } 
  else if (interaction.customId === 'close_ticket') {
    try {
      await interaction.reply('🔒 Ticket closing...');
      setTimeout(() => interaction.channel.delete(), 1000);
    } catch (error) {
      console.error(error);
      await interaction.reply({ content: '❌ Error closing ticket.', ephemeral: true });
    }
  }
});

client.login(process.env.TOKEN);

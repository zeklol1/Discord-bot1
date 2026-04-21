# Discord Bot

A Discord bot that can create channels, roles, and paste templates.

## Setup

1. Create a bot on the Discord Developer Portal.
2. Get the bot token.
3. Replace 'YOUR_BOT_TOKEN' in index.js with your token.
4. Run `npm start` to start the bot.

## Commands

- `!ping`: Replies with Pong!
- `!createchannel <name>`: Creates a text channel with the given name.
- `!createrole <name>`: Creates a role with the given name.
- `!template`: Pastes a welcome template message.
- `!createguild <template_code> <guild_name>`: Creates a new guild from a Discord template.

## Permissions

The bot needs the following permissions:
- Manage Channels
- Manage Roles
- Read Messages
- Send Messages

Make sure the bot has these permissions in your server.
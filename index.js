// index.js
const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');
const app = express();
app.get('/', (req, res) => res.send('Bot is alive!'));
app.listen(3000, () => console.log('Keep-alive webserver running.'));

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', async () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
    const guildId = process.env.GUILD_ID;
    const commands = [
        { name: 'ping', description: 'Replies with Pong!' }
    ];
    await client.application.commands.set(commands, guildId);
    console.log('✅ Slash command registered!');
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;
    if (interaction.commandName === 'ping') {
        await interaction.reply('Pong! 🏓');
    }
});

client.login(process.env.TOKEN);

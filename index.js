const TelegramBot = require('node-telegram-bot-api');
const express = require('express');

// 1. Setup Dummy Web Server for Render
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Concordium Bot Bridge is awake and listening!');
});

app.listen(port, () => {
    console.log(`Web server listening on port ${port}`);
});

// 2. Setup the Telegram Bot
const token = process.env.BOT_TOKEN; 
const groupLink = process.env.GROUP_LINK;

if (!token || !groupLink) {
    console.error("CRITICAL: BOT_TOKEN or GROUP_LINK environment variables are missing.");
    process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start(?: (.+))?/, (msg, match) => {
    const chatId = msg.chat.id;
    const adSource = match[1] ? match[1] : 'organic'; 
    
    // This will print to your Render server logs for tracking your ad clicks
    console.log(`[NEW JOIN] Source: ${adSource} | User ID: ${msg.from.id} | Username: ${msg.from.username}`);

    const welcomeMessage = `Welcome to Concordium India! 🇮🇳\n\nJoin our official community below to participate in our active USDT giveaways and connect with the team.`;

    const options = {
        reply_markup: {
            inline_keyboard: [
                [{ text: '🚀 Join Concordium India', url: groupLink }]
            ]
        }
    };

    bot.sendMessage(chatId, welcomeMessage, options);
});

console.log('Bot polling initialized...');
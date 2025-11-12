# 🧠 Active Dev Bot

A simple Discord bot built using **Discord.js v14** with a minimal **Express.js keep-alive server**.  
This bot responds to the `/ping` slash command with a “Pong!” message and includes a small web server that helps keep the bot active (useful when hosting on free services like Replit or Render).

---

## 🚀 Features
- Responds to `/ping` command with a fun “Pong! 🏓”.
- Includes an Express server to keep the bot alive.
- Slash command registration on startup.
- Lightweight and easy to deploy.

---

## 🧩 Requirements
- **Node.js v18+**
- **Discord Bot Token**
- **Guild (Server) ID**

---

## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/active-dev-bot.git
   cd active-dev-bot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set environment variables**
   Create a `.env` file in the root directory:
   ```bash
   TOKEN=your_discord_bot_token_here
   GUILD_ID=your_discord_guild_id_here
   ```

4. **Run the bot**
   ```bash
   node index.js
   ```

5. You should see:
   ```
   Keep-alive webserver running.
   ✅ Logged in as YourBotName
   ✅ Slash command registered!
   ```

---

## 🌐 Keep-Alive Web Server
The Express server runs on port **3000** and serves the message:
```
Bot is alive!
```
You can use this endpoint with uptime monitoring services (e.g., UptimeRobot) to keep your bot active.

---

## 💡 Example Usage
In your Discord server (where the bot is added), type:
```
/ping
```
The bot will reply:
```
Pong! 🏓
```

---

## 🧰 Dependencies
- [discord.js](https://www.npmjs.com/package/discord.js)
- [express](https://www.npmjs.com/package/express)

---

## ⚙️ Environment File Example
Create a file named `.env` or use this as `.env.example`:
```env
# Discord bot token from https://discord.com/developers/applications
TOKEN=your_discord_bot_token_here

# Guild (server) ID where slash commands will register
GUILD_ID=your_discord_guild_id_here
```

---

## 🚀 Deployment Guide

### 🟢 Replit Deployment
1. Import your project into Replit.
2. Add `TOKEN` and `GUILD_ID` as environment secrets in the Replit sidebar.
3. Run the project — you should see your bot come online.
4. Copy your Replit web server URL (something like `https://your-bot-name.repl.co`) and use it in UptimeRobot for keep-alive pings.

### 🔵 Render Deployment
1. Push your project to GitHub.
2. Create a new **Web Service** on [Render.com](https://render.com).
3. Set environment variables `TOKEN` and `GUILD_ID` under the “Environment” section.
4. Set the start command as:
   ```bash
   node index.js
   ```
5. Deploy — Render will host your bot and keep it active.

---

## 📜 License
This project is open-source and available under the [MIT License](LICENSE).

---

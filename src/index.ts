import type { Command } from './utils/types.js';
import { 
    ping,
    message,
    clear
} from './commands/index.js';
import {
    Client,
    GatewayIntentBits,
    Collection,
    Events,
    Interaction
} from 'discord.js';
import dotenv from 'dotenv';

dotenv.config();
console.clear();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds
    ]
});

client.commands = new Collection<string, Command>();
client.commands.set(ping.data.name, ping);
client.commands.set(message.data.name, message);
client.commands.set(clear.data.name, clear);

client.once(Events.ClientReady, (c) => {
    console.log(`Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction: Interaction) => {
    if (!interaction.isChatInputCommand()) return;
    
    const command = client.commands.get(interaction.commandName);
    if (!command) {
        console.error(`Command ${interaction.commandName} not found`);
        return;
    }

    try {
        await command.execute(interaction);
    } catch (err) {
        console.error(`Error executing command ${interaction.commandName}:`, err);

        const reply = { 
            content: 'There was an error executing this command', 
            ephemeral: true 
        };

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(reply);
        } else {
            await interaction.reply(reply);
        }
    }
});

const token = process.env.DISCORD_TOKEN;

if (!token) {
    console.error('DISCORD_TOKEN not found in .env');
    process.exit(1);
}

client.login(token);

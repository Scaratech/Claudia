import type { Command } from '../utils/types.js';
import { chat, type User } from '../utils/openrouter.js';
import {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    InteractionContextType
} from 'discord.js';

export const message: Command = {
    data: new SlashCommandBuilder()
        .setName('message')
        .setDescription('Send a message')
        .addStringOption(option =>
            option
                .setName('content')
                .setDescription('The message to send')
                .setRequired(true)
        )
        .setContexts([
            InteractionContextType.BotDM,
            InteractionContextType.PrivateChannel,
            InteractionContextType.Guild
        ])
        .setIntegrationTypes([1]),

    async execute(interaction: ChatInputCommandInteraction) {
        await interaction.deferReply();

        const content = interaction.options.getString('content', true);
        const user = interaction.user;

        try {
            const currentUser: User = {
                username: user.username,
                uid: user.id,
                name: user.displayName || user.globalName || user.username
            };

            const response = await chat(content, currentUser);
            const formatted = `> -# @${user.username}: ${content}\n${response}`;
            await interaction.editReply(formatted);
        } catch (err) {
            console.error('Error processing message command:', err);
            await interaction.editReply('Sorry, I encountered an error processing your message');
        }
    },
};

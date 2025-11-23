import type { Command } from '../utils/types.js';
import { clearConversation } from '../utils/openrouter.js';
import {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    InteractionContextType
} from 'discord.js';

export const clear: Command = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Clear the conversation history')
        .setContexts([
            InteractionContextType.BotDM,
            InteractionContextType.PrivateChannel,
            InteractionContextType.Guild
        ])
        .setIntegrationTypes([1]),

    async execute(interaction: ChatInputCommandInteraction) {
        clearConversation();
        await interaction.reply({
            content: 'Conversation history has been cleared',
            ephemeral: false
        });
    },
};

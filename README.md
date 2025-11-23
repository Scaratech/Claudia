# Claudia
Clyde brought back from the dead 🥹

## Setup
### Discord
1. Go to the [Discord developer portal](https://discord.com/developers/applications)
2. Create a new application
3. Copy the "Application ID"
4. Go to the "Installation" section and make sure only "User Install" is selected
    - Make sure it has the `applications.commands` scope
5. Go to the "Bot" tab and reset/copy its token
6. Go to the "OAuth2" tab, under "Scopes" select `applications.commands`. Integration type should be "User Install". Then, copy the "Generated URL" and paste it into Discord or your browser and add the app

### Code
Requirements: NodeJS, Git, PNPM
```sh
$ git clone https://github.com/scaratech/claudia
$ cd claudia
$ pnpm i
$ pnpm build
$ pnpm deploy
$ pnpm start
```
For `.env` configuration see `.env.example`
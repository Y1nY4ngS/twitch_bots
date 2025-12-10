const createClient = require('./bot/client');
const usernameY1n = process.env.TWITCH_BOT_Y1N
const passwordY1n = process.env.TWITCH_OAUTH_Y1N
const channelY1n = process.env.TWITCH_CHANNEL_Y1N

const usernameGino = process.env.TWITCH_BOT_GINO
const passwordGino = process.env.TWITCH_OAUTH_GINO
const channelGino = process.env.TWITCH_CHANNEL_GINO

const clientY1n = createClient(usernameY1n, passwordY1n, channelY1n);
const clientGino = createClient(usernameGino, passwordGino, channelGino);
clientY1n.connect();
clientGino.connect();


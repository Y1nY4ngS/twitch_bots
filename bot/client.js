const tmi = require('tmi.js');

function createClient(usernames, passwords, channels) {
    return new tmi.Client( {
        connection: {
            reconnect: true
        },
        identity: {
            username: usernames,
            password: passwords
        },
        channels: [channels]

    });
}

modules.exports = createClient;
const pool = require("./pool");


async function getMessage(){
    const { rows } = await pool.query("SELECT * FROM messages ORDER BY added ASC");
    return rows;
}

async function createMessage(messageUser, messageText){
    await pool.query("INSERT INTO messages (username, text) VALUES($1, $2)",[messageUser, messageText]);
}

module.exports = {
    getMessage,
    createMessage

}
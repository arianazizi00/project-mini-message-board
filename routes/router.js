const { Router } = require("express");

const router = Router();

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date().toISOString().split(".")[0].replace("T", ",")
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date().toISOString().split(".")[0].replace("T", ",")
    }
];



router.post('/new', (req, res) => {
    // res.send('POST request to the homepage');
    const data = req.body;
    /* console.log("User: ", data.user);
    console.log("Message: ", data.messageText);
    console.log("Date: ", data.added); */
    messages.push({
        text: data.messageText,
        user: data.messageUser,
        added: new Date().toISOString().split(".")[0].replace("T", ",")

    })
    res.redirect("/")
})











module.exports = {router, messages};
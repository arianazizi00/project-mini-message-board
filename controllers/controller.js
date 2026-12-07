const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");

const validateMessage = [
    body("messageUser").trim()
        .isLength({ min: 1, max: 256 }).withMessage('Username must be between 1 and 256 characters!'),
    body("messageText").trim()
        .isLength({ min: 1, max: 1000 }).withMessage('Message cannot be empty!')
];

const links = [
    { href: "/", text: "Message Board" },
    { href: "/new", text: "New message" },
]

async function getMessages( req, res, next){
    try{
        const messages = await db.getMessage();
        res.render("index", {
            title: "Mini Message Board",
            messages: messages,
            links: links
        })
    } catch(err){
        next(err);
    }
};


const createMessages = [
    validateMessage,
    async (req, res, next) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).render("form", {
                title: "New message",
                links: links,
                errors: errors.array(),
            })
        }
    try{

        const { messageUser, messageText } = matchedData(req);
        await db.createMessage(messageUser, messageText);
        res.redirect("/");
    } catch(err){
        next(err);
    }
}]


async function getNewMessageForm(req, res){
    res.render("form", {
        title: 'New message',
        links: links
    })
}









module.exports = {
    getMessages,
    getNewMessageForm,
    createMessages
};
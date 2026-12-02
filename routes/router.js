const { Router } = require("express");

const router = Router();

const messages = [
    {
        text: "Hi there!",
        username: "Amando",
        added: new Date().toISOString().split(".")[0].replace("T", ",")
    },
    {
        text: "Hello World!",
        username: "Charles",
        added: new Date().toISOString().split(".")[0].replace("T", ",")
    }
];















module.exports = {router, messages};
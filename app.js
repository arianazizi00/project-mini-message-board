require("dotenv").config();
const express = require('express');
const path = require("node:path");
const { router, messages } = require('./routes/router');
const { Pool } = require("pg");


const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});

pool.on("error", (err) => {
    console.error("Unexpected idle client error", err);
});

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

// app.locals.messages = messages;
const links = [
    { href: "/", text: "Message Board" },
    { href: "/new", text: "New message" },
]
// app.locals.links = links;
// GET request


app.get("/", async( req, res, next) => {
    try{
        const { rows } = await pool.query("SELECT * FROM messages ORDER BY added ASC");
        res.render("index", {
            title: "Mini Message Board",
            messages: rows,
            links: links
        })
    } catch(err){
        next(err);
    }
});


/* app.get("/", (req, res) => {
    
}); */


app.post('/new', async (req, res, next) => {
    try{

        const { messageUser, messageText } = req.body;
        /* messages.push({
            text: data.messageText,
            username: data.messageUser,
            added: new Date().toISOString().split(".")[0].replace("T", ",")
        }) */
        await pool.query("INSERT INTO messages (username, text) VALUES($1, $2)",[messageUser, messageText]);
        res.redirect("/");
    } catch(err){
        next(err);
    }
})


router.get('/', (req, res) => {
    res.render("form", {
        title: 'New message',
        links: links
    })
})



// POST request






app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Assets

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

// USE request





app.use("/", router);
app.use("/new", router);




app.listen(PORT, (error) => {
    if(error){
        throw error;
    }

    console.log(`Express app listening on port ${PORT}`);
});
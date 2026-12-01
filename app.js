const express = require('express');
const path = require("node:path");
const { router, messages } = require('./routes/router');

const app = express();
const PORT = 3000;

// app.locals.messages = messages;
const links = [
    { href: "/", text: "Message Board" },
    { href: "/new", text: "New message" },
]
// app.locals.links = links;
// GET request

app.get("/", (req, res) => {
    res.render("index", {
        title: "Mini Message Board",
        messages: messages,
        links: links
    });
});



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


app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


app.use("/", router);
app.use("/new", router);




app.listen(PORT, (error) => {
    if(error){
        throw error;
    }

    console.log(`Express app listening on port ${PORT}`);
});
require("dotenv").config();
const express = require('express');
const path = require("node:path");
const router = require('./routes/router');


const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Assets

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));



app.use("/", router);
app.use("/new", router);


app.use((req, res, next) => {
    res.locals.links = [
    { href: "/", text: "Message Board" },
    { href: "/new", text: "New message" },
];
next();
});




app.listen(PORT, (error) => {
    if(error){
        throw error;
    }

    console.log(`Express app listening on port ${PORT}`);
});
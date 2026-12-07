const { Router } = require("express");
const router = Router();
const controller = require("../controllers/controller");

router.get("/", controller.getMessages);
router.get("/new", controller.getNewMessageForm);
router.post("/new", controller.createMessages);


module.exports = router;
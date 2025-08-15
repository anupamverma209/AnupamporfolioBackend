const express = require("express");
const router = express.Router();
const createMessage = require("../controllers/messageController");


router.post("/message", createMessage);

router.get("/", (req, res) => {
  res.send("Hello from the server");
});

module.exports = router;

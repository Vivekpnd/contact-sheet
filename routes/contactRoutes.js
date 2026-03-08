const express = require("express");

const router = express.Router();

const { submitContact } = require("../controllers/contactController");

/* POST Contact Form */

router.post("/", submitContact);

module.exports = router;
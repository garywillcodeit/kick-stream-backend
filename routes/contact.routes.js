const router = require("express").Router();
const contactUsEmailCtrl = require("../controllers/contact/contact_us_email.controller");
const sendEmailValidator = require("../middlewares/validators/contact/send_email.validator");

router.post("/send-email", sendEmailValidator, contactUsEmailCtrl);

module.exports = router;

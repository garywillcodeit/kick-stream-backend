const ageCookieVerification = require("../controllers/check/age_cookie_verification.controller");
const setAgeCookie = require("../controllers/check/set_age_cookie.controller");

const router = require("express").Router();

router.get("/check-cookie", ageCookieVerification);
router.get("/set-age-cookie", setAgeCookie);

module.exports = router;

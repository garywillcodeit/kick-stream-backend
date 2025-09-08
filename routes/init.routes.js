const router = require("express").Router();
const seoInitController = require("../controllers/initialization/seo_init.controller");

router.get("/seo", seoInitController);

module.exports = router;

const generateSitemap = require("../controllers/seo/generate_sitemap.controller");

const router = require("express").Router();

router.get("/generate-sitemap", generateSitemap);

module.exports = router;

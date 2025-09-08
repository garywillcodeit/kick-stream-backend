const fs = require("fs");
const responseManager = require("../../utils/features/response_manager");

const seoInitController = async (req, res) => {
  try {
    let sitemapPath = "public/sitemap.xml";
    let lastUpdate;

    if (fs.existsSync(sitemapPath)) {
      const metadata = fs.statSync(sitemapPath);
      lastUpdate = metadata.mtime;
    }

    res.status(200).json({ lastUpdate });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = seoInitController;

const fs = require("fs");
const Content = require("../../models/content.model");
const createUrlTag = require("../../utils/features/create_url_tag");
const getSitemapDateFormat = require("../../utils/features/get_sitemap_date_format");
const responseManager = require("../../utils/features/response_manager");

const generateSitemap = async (req, res) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  const staticUrls = [
    "https://kick-stream.snappy-ads.com",
    "https://kick-stream.snappy-ads.com/discover",
    "https://kick-stream.snappy-ads.com/contact-us",
    "https://kick-stream.snappy-ads.com/login",
    "https://kick-stream.snappy-ads.com/terms-of-use",
    "https://kick-stream.snappy-ads.com/privacy-policy",
  ];

  try {
    let contents = await Content.find({ type: { $ne: "deleted" } })
      .select("slug categories updatedAt")
      .populate("categories")
      .lean();

    let catIds = [];
    let catData = [];

    for (let ctn of contents) {
      for (let cat of ctn.categories) {
        if (!catIds.includes(cat._id.toString())) {
          catIds.push(cat._id.toString());
          catData.push(cat);
        }
      }
    }

    staticUrls.forEach((url) => {
      xml += createUrlTag(url);
    });

    catData.forEach((e) => {
      const url = `https://kick-stream.snappy-ads.com/category/${e.slug}`;
      const formattedDate = getSitemapDateFormat(e.updatedAt);
      xml += createUrlTag(url, formattedDate);
    });

    contents.forEach((e) => {
      const url = `https://kick-stream.snappy-ads.com/content/${e.slug}`;
      const formattedDate = getSitemapDateFormat(e.updatedAt);
      xml += createUrlTag(url, formattedDate);
    });

    xml += "</urlset>";

    const sitemapPath = "public/sitemap.xml";

    fs.writeFileSync(sitemapPath, xml);

    const metadata = fs.statSync(sitemapPath);

    res.status(200).json({
      msg: "Sitemap successfully generated!",
      lastUpdate: metadata.mtime,
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = generateSitemap;

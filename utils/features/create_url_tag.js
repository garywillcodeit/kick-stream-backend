const createUrlTag = (url, formattedDate = "2025-01-19") => {
  let xml = "  <url>\n";
  xml += `      <loc>${url}</loc>\n`;
  xml += `      <lastmod>${formattedDate}</lastmod>\n`;
  xml += `      <changefreq>never</changefreq>\n`;
  xml += `      <priority>1</priority>\n`;
  xml += "  </url>\n";

  return xml;
};

module.exports = createUrlTag;

const slugify = (data, withTimestamps) => {
  const authChars = "abcdefghijklmnopqrstuvwxyz0123456789-";

  data = data
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll(" ", "-")
    .split("")
    .splice(0, 50)
    .map((item) => {
      if (!authChars.includes(item)) {
        return "-";
      } else return item;
    })
    .join("");

  if (withTimestamps) data = data + "-" + Date.now();

  return data;
};

module.exports = slugify;

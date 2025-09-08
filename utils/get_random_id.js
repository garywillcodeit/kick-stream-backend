const getRandomId = (nbChars) => {
  const characters = "abcdefghijklmnopqrstuvwxyz0123456789";
  let id = "";

  for (let i = 0; i < nbChars; i++) {
    let randomChar = Math.round(Math.random() * characters.length);
    if (randomChar > characters.length - 1) randomChar = characters.length - 1;
    id += characters[randomChar];
  }

  return id + Date.now();
};

module.exports = getRandomId;

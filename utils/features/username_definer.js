const usernameDefiner = () => {
  let username = "user";

  const characters = "abcdefghijklmnopqrstuvwxyz";

  for (let i = 0; i < 4; i++) {
    let randomChar = Math.round(Math.random() * characters.length);
    if (randomChar > 25) randomChar = 25;
    username += characters[randomChar];
  }

  return username + Date.now();
};

module.exports = usernameDefiner;

const getRandomIndex = (list) => {
  let randomIndex = -1;

  do {
    randomIndex = Math.floor(Math.random() * list.length);
  } while (randomIndex < 0 || randomIndex > list.length - 1);

  return list[randomIndex];
};

module.exports = getRandomIndex;

const randomWords = (quantity) => {
  return `(?: \\w+){0,${quantity}}`;
};

const randomWords3 = randomWords(3);
const randomWords4 = randomWords(4);

module.exports = { randomWords, randomWords3, randomWords4 };

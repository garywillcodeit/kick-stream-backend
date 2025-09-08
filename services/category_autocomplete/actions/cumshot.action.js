const cumshotLabels = () => {
  return [
    "came",
    "comes?",
    "cumshoted",
    "cumshots?",
    "cums?",
    "(gets?|got) (cumshot|cumshoted)",
  ].join("|");
};

const cumshotTerms = `(${cumshotLabels()})`;

module.exports = cumshotTerms;

const bigSizeLabels = () => {
  return [
    "big",
    "colossal",
    "enormous",
    "fat",
    "gigantic",
    "huge",
    "immense",
    "large",
    "massive",
    "monstrous",
    "phat",
    "substantial",
    "tremendous",
    "vast",
    "voluminous",
  ].join("|");
};

const bigSizeTerms = `(?:very )?(${bigSizeLabels()})`;

module.exports = bigSizeTerms;

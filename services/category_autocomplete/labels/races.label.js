const races = () => {
  return [
    "arab",
    "asian",
    "black",
    "black biracial",
    "brown",
    "french",
    "indian",
    "latino",
    "metis",
    "redheads?",
    "russian",
    "white",
  ].join("|");
};

const raceLabels = `(${races()})`;

module.exports = raceLabels;

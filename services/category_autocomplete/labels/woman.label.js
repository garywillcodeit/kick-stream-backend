const womanLabels = () => {
  return [
    "bbw",
    "babes?",
    "bitch",
    "bitches",
    "blondies?",
    "blondes?",
    "brunettes?",
    "chicks?",
    "ebonies",
    "ebony",
    "females?",
    "gfs?",
    "girlfriends?",
    "girls?",
    "grannies",
    "granny",
    "her",
    "latinas?",
    "lesbians?",
    "maids?",
    "milfs?",
    "mylfs?",
    "redheads?",
    "she",
    "wifes?",
    "woman",
    "women",
  ].join("|");
};

const whiteWomanLabels = () => {
  return ["blondies?", "blondes?", "brunettes?", "redheads?", "white"].join(
    "|"
  );
};

module.exports = { womanLabels, whiteWomanLabels };

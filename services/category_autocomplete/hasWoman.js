const hasWoman = (title) => {
  const terms = [
    "pussy",
    "woman",
    "girl",
    "granny",
    "latina",
    "brunette",
    "bbw",
    "curly babe",
    "blonde",
    "brunette",
    "milf",
    "m.i.l.f",
    "m.i.l.f.",
    "asian babe",
    "latina",
    "asian woman",
    "redhead woman",
    "redhead girl",
    "redhead babe",
    "metis woman",
    "black woman",
    "ebony",
  ];

  for (let term of terms) {
    if (title.includes(term)) {
      return true;
    }
  }

  return false;
};

export default hasWoman;

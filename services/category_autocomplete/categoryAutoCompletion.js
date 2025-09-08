const AppError = require("../../errors/app.error");
const termsForCategorization = require("./termsForCategorization");
const autoAddCategory = require("./auto_add_category");
const detectPawg = require("./detect_pawg");
const detectInterracial = require("./detect_interracial");

const categoryAutoCompletion = (title) => {
  if (!title) {
    throw new AppError("You must write a title.", 400);
  }

  title = title.trim().toLowerCase().replaceAll("'", " ").replace(/\s+/g, " ");
  let selectedCats = [];

  for (let data of termsForCategorization) {
    for (let term of data.terms) {
      if (term instanceof RegExp) {
        if (title.match(term)) {
          selectedCats.push(data.id);

          break;
        }
      } else if (title.includes(term.toLowerCase())) {
        selectedCats.push(data.id);

        break;
      }
    }

    for (let term of data.exclude) {
      if (term instanceof RegExp) {
        if (title.match(term)) {
          selectedCats = selectedCats.filter((e) => e !== data.id);
        }
      } else if (title.includes(term.toLowerCase())) {
        selectedCats = selectedCats.filter((e) => e !== data.id);
        break;
      }
    }
  }

  selectedCats = detectInterracial(selectedCats);
  selectedCats = detectPawg(selectedCats);
  selectedCats = autoAddCategory(selectedCats);

  return selectedCats;
};

module.exports = categoryAutoCompletion;

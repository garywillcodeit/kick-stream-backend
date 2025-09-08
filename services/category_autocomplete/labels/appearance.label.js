const appearances = () => {
  return ["fat", "hairy", "mature", "skinny", "tanned skin", "tattooed"].join(
    "|"
  );
};

const appearanceLabels = `(${appearances()})`;

module.exports = appearanceLabels;

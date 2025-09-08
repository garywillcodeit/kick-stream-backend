const places = () => {
  return ["bus", "car", "mall", "park"].join("|");
};

const placesLabels = `(${places()})`;

module.exports = placesLabels;

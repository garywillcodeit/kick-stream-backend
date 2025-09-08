const Category = require("../../models/category.model");
const responseManager = require("../../utils/features/response_manager");
const slugify = require("../../utils/features/slugify");

const createCategory = async (req, res) => {
  const { name } = req.body;

  try {
    const category = await Category.create({ name, slug: slugify(name) });

    res.status(201).json({ category, msg: "Category successfully created." });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createCategory;

const categories = [
  "Zinedine Zidane",
  "Cristiano Ronaldo",
  "Lionel Messi",
  "Zlatan Ibrahimović",
  "Ronaldinho",
  "Neymar Jr",
  "Diego Maradona",
  "Pelé",
  "Kylian Mbappé",
  "David Beckham",
  "Goals",
  "Free Kicks",
  "Penalties",
  "Long Shots",
  "Headers",
  "Assists",
  "Nutmegs",
  "Tackles",
  "Red Cards",
  "Celebrations",
  "Best Saves",
  "Penalty Saves",
  "Goalkeeper Mistakes",
  "Reflex Saves",
  "One-on-One Saves",
  "Champions League",
  "World Cup",
  "Euro Cup",
  "Copa America",
  "Premier League",
  "La Liga",
  "Serie A",
  "Bundesliga",
  "Ligue 1",
  "MLS",
  "Last-Minute Goals",
  "Comebacks",
  "Derby Matches",
  "Historic Matches",
  "Underdog Stories",
  "Dribbling Skills",
  "Freestyle Football",
  "Tricks & Skills",
  "Rabona Goals",
  "Bicycle Kicks",
  "Panenka Penalties",
  "Funny Moments",
  "Fans Reactions",
  "Locker Room Vibes",
  "Football Fails",
];

async function newCategory() {
  // await Category.create({ name: "Goal", slug: slugify(name) });

  const docs = categories.map((cat) => ({
    name: cat,
    slug: slugify(cat),
  }));

  await Category.insertMany(docs);
}

// newCategory();

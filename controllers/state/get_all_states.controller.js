const State = require("../../models/state.model");
const responseManager = require("../../utils/features/response_manager");

const getAllStateController = async (req, res) => {
  try {
    const states = await State.find().populate("createdBy lastUpdateBy");

    res.status(200).json(states);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getAllStateController;

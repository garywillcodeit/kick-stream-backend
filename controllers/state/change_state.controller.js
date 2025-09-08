const Error404 = require("../../errors/error_404.error");
const State = require("../../models/state.model");
const responseManager = require("../../utils/features/response_manager");

const changeStateCtrl = async (req, res) => {
  const { adminId } = req;
  const { id } = req.params;
  let states = [];
  try {
    let state = await State.findById(id);

    state = await State.findByIdAndUpdate(
      id,
      {
        lastUpdateBy: adminId,
        isActive: !state.isActive,
      },
      { new: true }
    );

    if (!state) {
      throw new Error404("This state does not exist.");
    }

    states.push(state);

    if (id === process.env.MEDIA_PROCESS_STATE_ID && state.isActive === false) {
      state = await State.findByIdAndUpdate(
        { _id: process.env.MEDIA_UPLOAD_STATE_ID },
        { isActive: false },
        { new: true }
      );

      states.push(state);
    }

    res.status(200).json(states);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = changeStateCtrl;

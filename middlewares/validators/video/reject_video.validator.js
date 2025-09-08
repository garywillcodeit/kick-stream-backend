const { isValidObjectId } = require("mongoose");
const responseManager = require("../../../utils/features/response_manager");

const rejectVideoValidator = (req, res, next) => {
  const { id } = req.params;

  const { selectedReason, otherReason } = req.body;

  try {
    if (!isValidObjectId(id)) {
      throw new Error("The video id is incorrect");
    }

    if (!selectedReason) {
      throw new Error("You must select a reason.");
    }

    if (typeof selectedReason !== "string") {
      throw new Error(
        "There is a problem with the rejection reason. Please, retry."
      );
    }

    if (selectedReason.trim().length > 1000) {
      throw new Error(
        "The rejection reason is too long (1000 characters max)."
      );
    }

    let adminRejectionReason = selectedReason;

    if (selectedReason === "other") {
      if (!otherReason) {
        throw new Error("You must specify a reason.");
      }

      if (typeof otherReason !== "string") {
        throw new Error(
          "There is a problem with the rejection reason. Please, retry."
        );
      }

      if (otherReason.trim().length > 1000) {
        throw new Error(
          "The rejection reason is too long (1000 characters max)."
        );
      }

      adminRejectionReason = otherReason;
    }

    req.body = {
      adminRejectionReason,
    };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = rejectVideoValidator;

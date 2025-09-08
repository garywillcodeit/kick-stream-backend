const { isValidObjectId } = require("mongoose");
const Error404 = require("../../../errors/error_404.error");
const responseManager = require("../../../utils/features/response_manager");
const isNull = require("../../../utils/validators/is_null");

const adminConfirmReportValidator = (req, res, next) => {
  const { id } = req.params;
  const { reason, otherReason } = req.body;
  try {
    if (!isValidObjectId(id)) {
      throw new Error404("The report id is incorrect");
    }

    if (isNull(reason)) {
      throw new Error("You must select a reason.");
    }

    if (typeof reason !== "string") {
      throw new Error(
        "There is a problem with the rejection reason. Please, retry."
      );
    }

    if (reason.trim().length > 1000) {
      throw new Error(
        "The rejection reason is too long (1000 characters max)."
      );
    }

    let adminReason = reason;

    if (reason === "other") {
      if (isNull(otherReason)) {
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

      adminReason = otherReason;
    }

    req.body = { adminReason };

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = adminConfirmReportValidator;

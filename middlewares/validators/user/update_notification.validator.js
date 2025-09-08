const responseManager = require("../../../utils/features/response_manager");

const updateNotificationValidator = async (req, res, next) => {
  let { notifications } = req.body;

  try {
    Object.keys(notifications).forEach((item) => {
      if (typeof notifications[item] !== "boolean")
        throw new Error(
          "Problem found with the notification's parameters. Please, retry or contact support."
        );
    });

    req.body = { notifications };
    req.resMsg = "Your notification settings have been updated.";

    next();
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = updateNotificationValidator;

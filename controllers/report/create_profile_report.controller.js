const UserNotFoundError = require("../../errors/user_not_found.error");
const Report = require("../../models/report.model");
const User = require("../../models/user.model");
const responseManager = require("../../utils/features/response_manager");

const createProfileReportCtrl = async (req, res) => {
  const { userId: reportedBy, body } = req;
  const { username } = req.params;

  try {
    const profile = await User.findOne({ username }).select("_id");

    if (!profile) {
      throw new UserNotFoundError();
    }

    const profileId = profile._id.toString();

    const report = await Report.findOne({ profileId, reportedBy });

    if (report) {
      throw new Error("You have already reported this profile.");
    }

    await Report.create({
      reportedBy,
      profileId,
      reason: body.reason,
    });

    res
      .status(201)
      .json({ msg: "This profile has been successfully reported!" });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = createProfileReportCtrl;

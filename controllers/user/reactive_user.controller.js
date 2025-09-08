const UserNotFoundError = require("../../errors/user_not_found.error");
const User = require("../../models/user.model");
const reactivateUserSrvc = require("../../services/user/reactivate_user.service");
const responseManager = require("../../utils/features/response_manager");

const reactiveUserCtrl = async (req, res) => {
  const { adminId } = req;
  const { id } = req.params;
  try {
    const user = await User.findOne({
      _id: id,
      isPermanentlySuspended: { $exists: false },
    });

    if (!user) {
      throw new UserNotFoundError();
    }

    reactivateUserSrvc(user, adminId);

    res.status(200).json({
      msg: `The user ${user.username} has been reactivated!`,
      user: { isTemporarySuspended: false },
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = reactiveUserCtrl;

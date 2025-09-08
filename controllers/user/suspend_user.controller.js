const UserNotFoundError = require("../../errors/user_not_found.error");
const User = require("../../models/user.model");
const suspendAccountPermanently = require("../../services/user/suspend_account_permanently.service");
const suspendAccountTemporary = require("../../services/user/suspend_account_temporary.service");
const responseManager = require("../../utils/features/response_manager");

const suspendUserCtrl = async (req, res) => {
  const { adminId } = req;
  const { id } = req.params;
  const { type } = req.body;

  try {
    let user = await User.findById(id).select("_id username");

    if (!user) {
      throw new UserNotFoundError();
    }

    if (type === "temporary") {
      await suspendAccountTemporary(id, adminId);
      user.isTemporarySuspended = true;
    } else if (type === "permanent") {
      await suspendAccountPermanently(id, adminId);
      user.isPermanentlySuspended = true;
    }

    res.status(200).json({
      user,
      msg: `The user ${user.username} has been ${type} suspended.`,
    });
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = suspendUserCtrl;

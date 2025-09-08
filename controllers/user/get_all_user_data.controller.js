const getLoggedUserDataService = require("../../services/user/get_logged_user.service");
const responseManager = require("../../utils/features/response_manager");

const getAllUserData = async (req, res) => {
  try {
    const user = await getLoggedUserDataService(req.cookies, res);

    res.status(200).json(user);
  } catch (error) {
    responseManager(req, res, error);
  }
};

module.exports = getAllUserData;

const findAllUsersCtrl = require("../controllers/user/find_all_users.controller");
const findOneUserCtrl = require("../controllers/user/find_one_user.controller");
const reactiveUserCtrl = require("../controllers/user/reactive_user.controller");
const suspendUserCtrl = require("../controllers/user/suspend_user.controller");
const createUserValidator = require("../middlewares/validators/user/create_user.validator");
const suspendUserValidator = require("../middlewares/validators/user/suspend_user.validator");

const router = require("express").Router();

router.post("/create", createUserValidator);
router.post("/find", findAllUsersCtrl);
router.get("/reactive/:id", reactiveUserCtrl);
router.get("/:id", findOneUserCtrl);
router.post("/suspend/:id", suspendUserValidator, suspendUserCtrl);

module.exports = router;

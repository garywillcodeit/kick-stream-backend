const changeStateCtrl = require("../controllers/state/change_state.controller");
const getAllStateController = require("../controllers/state/get_all_states.controller");

const router = require("express").Router();

router.get("/", getAllStateController);
router.put("/:id", changeStateCtrl);

module.exports = router;

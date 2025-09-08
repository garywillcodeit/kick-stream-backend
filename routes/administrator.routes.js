const findAllAdminsCtrl = require("../controllers/administrator/find_all_admin.controller");
const findOneAdminCtrl = require("../controllers/administrator/find_one_admin.controller");

const router = require("express").Router();

router.post("/find", findAllAdminsCtrl);
router.get("/:id", findOneAdminCtrl);

module.exports = router;

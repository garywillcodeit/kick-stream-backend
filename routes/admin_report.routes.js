const router = require("express").Router();
const getAllReportsCtrl = require("../controllers/admin_controllers/report/get_all_reports.controller");
const getReportById = require("../controllers/admin_controllers/report/get_report_by_id.controller");
const rejectReportCtrl = require("../controllers/admin_controllers/report/reject_report.controller");
const adminConfirmReportValidator = require("../middlewares/validators/report/admin_confirm_report.validator");
const validateReportCtrl = require("../controllers/admin_controllers/report/validate_report.controller");

router.post("/", getAllReportsCtrl);
router.get("/:id", getReportById);
router.put("/reject/:id", rejectReportCtrl);
router.put("/validate/:id", adminConfirmReportValidator, validateReportCtrl);

module.exports = router;

const router = require("express").Router();
const createContentReportCtrl = require("../controllers/report/create_content_report.controller");
const reportValidator = require("../middlewares/validators/report/user_report.validator");
const createProfileReportCtrl = require("../controllers/report/create_profile_report.controller");
const createCommentReportCtrl = require("../controllers/report/create_comment_report.controller");

router.post("/video/:id", reportValidator, createContentReportCtrl);
router.post("/profile/:username", reportValidator, createProfileReportCtrl);
router.post("/comment/:id", reportValidator, createCommentReportCtrl);

module.exports = router;

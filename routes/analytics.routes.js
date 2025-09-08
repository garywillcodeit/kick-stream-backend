const router = require("express").Router();
const getAllAnalytics = require("../controllers/admin_controllers/analytics/get_all_analytics.controllers");

router.get("/", getAllAnalytics);

module.exports = router;

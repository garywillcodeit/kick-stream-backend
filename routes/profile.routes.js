const router = require("express").Router();
const getProfileDataCtrl = require("../controllers/user/get_profile_data.controller");
const getMoreProfileContentsCtrl = require("../controllers/content/get_more_profile_contents.controller");

router.get("/:username", getProfileDataCtrl);
router.post("/load-more-content/:username", getMoreProfileContentsCtrl);

module.exports = router;

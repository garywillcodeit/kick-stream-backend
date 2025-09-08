const router = require("express").Router();
const deleteUserVideoCtrl = require("../controllers/user/delete_video_by_user.controller");
const getContentDataCtrl = require("../controllers/content/get_content_data.controller");
const updateContentValidator = require("../middlewares/validators/content/update_content.validator");
const updateContentDataCtrl = require("../controllers/content/update_content_data.controller");

router.get("/:slug", getContentDataCtrl);
router.put("/:slug", updateContentValidator, updateContentDataCtrl);
router.delete("/:id", deleteUserVideoCtrl);

module.exports = router;

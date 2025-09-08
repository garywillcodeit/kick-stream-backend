const router = require("express").Router();
const getAllCategoriesCtrl = require("../controllers/category/get_all_categories_for_user.controller");
const uploadNewVideoCtrl = require("../controllers/upload/upload_new_video.controller");
const newVideoValidator = require("../middlewares/validators/upload/new_video.validator");
const switchToWaitProcessCtrl = require("../controllers/upload/switch_to_wait_process.controller");
const deleteForErrorCtrl = require("../controllers/upload/delete_for_error.controller");
const categoriesAutoCompCtrl = require("../controllers/category/categoriesAutoComp.controller");
const checkUploadStateMdwr = require("../middlewares/check_upload_state.middleware");
const updateAvatarValidator = require("../middlewares/validators/user/update_avatar.validator");
const updateUserAvatarController = require("../controllers/user/update_user_avatar.controller");
const switchAvatarStatusCtrl = require("../controllers/user/switch_avatar_status.controller");

router.get("/get-categories", getAllCategoriesCtrl);
router.post("/category-auto-comp", categoriesAutoCompCtrl);
router.post(
  "/video/new",
  checkUploadStateMdwr,
  newVideoValidator,
  uploadNewVideoCtrl
);
router.put("/video/switch-status/:id", switchToWaitProcessCtrl);
router.delete("/delete-for-error/:id", deleteForErrorCtrl);

router.put(
  "/avatar/new",
  checkUploadStateMdwr,
  updateAvatarValidator,
  updateUserAvatarController
);
router.put("/avatar/switch-status", switchAvatarStatusCtrl);

module.exports = router;

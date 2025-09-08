const router = require("express").Router();
const contentLikeController = require("../controllers/interaction/content_like.controller");
const contentCommentController = require("../controllers/interaction/content_comment.controller");
const findAllCommentCtrl = require("../controllers/interaction/find_all_comments.controller");
const createContentViewCtrl = require("../controllers/interaction/create_content_view.controller");
const commentLikeController = require("../controllers/interaction/comment_like.controller");
const requiredUser = require("../middlewares/auth/required_user.middleware");
const requiredAuth = require("../middlewares/auth/required_auth.middleware");
const contentDislikeController = require("../controllers/interaction/content_dislike.controller");
const deleteOneCommentCtrl = require("../controllers/interaction/delete_one_comment.controller");
const commentValidator = require("../middlewares/validators/content/comment.validator");
const commentLimiterMdlw = require("../middlewares/interactions/comment_limiter.middleware");

// CONTENT LIKE
router.post("/like-content/:contentId", requiredUser, contentLikeController);

// CONTENT DISLIKE
router.post("/dislike-content/:slug", requiredUser, contentDislikeController);

//VIDEO COMMENT
router.post(
  "/comment-content/:contentId",
  requiredAuth,
  commentValidator,
  commentLimiterMdlw,
  contentCommentController
);
router.post("/get-comments/:id", requiredUser, findAllCommentCtrl);
router.delete("/comment/:id", requiredAuth, deleteOneCommentCtrl);

//CONTENT VIEW
router.post("/view/:contentId", requiredUser, createContentViewCtrl);

// COMMENT LIKE
router.post("/like-comment/:id", requiredUser, commentLikeController);

module.exports = router;

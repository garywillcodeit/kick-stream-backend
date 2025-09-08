const findAllComments = require("../controllers/comments/find_all_comments.controller");
const findOneComment = require("../controllers/comments/find_one_comment.controller");

const router = require("express").Router();

router.post("/find", findAllComments);
router.get("/:id", findOneComment);

module.exports = router;

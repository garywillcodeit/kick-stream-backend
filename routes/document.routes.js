const findDocBySlugCtrl = require("../controllers/document/find_one_doc_by_slug.controller");

const router = require("express").Router();

router.get("/:slug", findDocBySlugCtrl);

module.exports = router;

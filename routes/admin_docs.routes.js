const createDocController = require("../controllers/document/create_document.controller");
const deleteDocController = require("../controllers/document/delete_document.controller");
const findAllDocController = require("../controllers/document/find_all_document.controller");
const findOneDocController = require("../controllers/document/find_one_document.controller");
const updateDocController = require("../controllers/document/update_document.controller");
const documentValidator = require("../middlewares/validators/document.validator");

const router = require("express").Router();

router.post("/", documentValidator, createDocController);
router.get("/", findAllDocController);
router.get("/:id", findOneDocController);
router.put("/:id", documentValidator, updateDocController);
router.delete("/:id", deleteDocController);

module.exports = router;

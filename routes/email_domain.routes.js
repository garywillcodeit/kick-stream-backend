const deleteEmailDomainCtrl = require("../controllers/email_domain/delete_email_domain.controller");
const findAllEmailDomainCtrl = require("../controllers/email_domain/find_all_email_domain.controller");

const router = require("express").Router();

router.get("/", findAllEmailDomainCtrl);
router.delete("/:domain", deleteEmailDomainCtrl);

module.exports = router;

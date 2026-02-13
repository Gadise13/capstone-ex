const router = require("express").Router();
const controller = require("../controllers/profile.controller");
const { authenticateToken } = require("../middlewares/authMiddleware");

router.use(authenticateToken);

router.get("/me", controller.getMyProfile);
router.put("/me", controller.updateMyProfile);

module.exports = router;




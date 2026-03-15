
const express = require("express")
const router = express.Router()

const controller = require("../controllers/articleController")
const upload = require("../middleware/upload")

router.get("/articles", controller.getAll)
router.post("/articles", upload.single("thumbnail"), controller.create)
router.put("/articles/:id", upload.single("thumbnail"), controller.update)
router.delete("/articles/:id", controller.delete)
router.patch("/articles/:id/publish", controller.publish)
router.get("/search", controller.search)

module.exports = router

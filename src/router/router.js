const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const authRoutes = require("./authRoute");
const adminRoutes = require("./adminRoute");
const publicRoutes = require("./publicRoute");
const uploadController = require("../app/upload/uploadController");
const samplePdf = require("../app/report/pdf/sample.js");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/public", publicRoutes);

// Upload Route

router.post("/file/upload/:fileCategory?", uploadController.upload);
router.post("/file/load", uploadController.load);
router.delete("/file/delete", uploadController.delete);
router.get("/file/category", uploadController.category);
router.get("/file/mime-type", uploadController.mime);
router.get("/file/default", uploadController.default);

router.get("/generate-pdf", samplePdf);

router.get("/", function (_, res) {
  res.send("Server OK");
});

module.exports = router;

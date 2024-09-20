const express = require("express");

const disasterCategoryController = require("../app/public/media/disasterCategoryController");
const graphicInfoController = require("../app/public/media/graphicInfoController");
const documentController = require("../app/public/media/documentController");
const newsInformationController = require("../app/public/media/newsInformationController");
const videoController = require("../app/public/media/videoController");
const peringatanDiniController = require("../app/public/api-cms/peringatanDiniController");
const faqCategoryController = require("../app/public/faq/faqCategoryController");
const faqController = require("../app/public/faq/faqController");
const apiController = require("../app/public/api/apiController");
const sliderController = require("../app/public/layout/sliderController");
const galleryController = require("../app/public/media/galleryController");
// const visitorController = require("../app/public/api/visitorController");
const rainFallExcelController = require("../app/admin/report/rainFallExcelController");
const currentTimeStampController = require("../app/admin/master/currentTimeStampController");
const peringatanDiniApiController = require("../app/public/api/peringatanDiniApiController");
const prakicuController = require("../app/public/api/prakicuController");
const router = express.Router();

/* Disaster Category Route */
const disasterCategoryRoute = router.route("/disaster-category");
disasterCategoryRoute.get(disasterCategoryController.validate("get"), disasterCategoryController.get);
router.get("/disaster-category/list", disasterCategoryController.list);
router.post("/disaster-category/data", disasterCategoryController.data);

/* Peringatan Dini APi Route */
router.post("/peringatan-dini-api", peringatanDiniApiController.update);
router.get("/peringatan-dini-api/list", peringatanDiniApiController.list);

/* Prakicu Api Route */
router.get("/prakicu/list", prakicuController.list);

/* Graphic Info Route */
const graphicInfoRoute = router.route("/graphicinfo");
graphicInfoRoute.get(graphicInfoController.validate("get"), graphicInfoController.get);
router.get("/graphicinfo/list", graphicInfoController.list);
router.post("/graphicinfo/data", graphicInfoController.data);

/* Document Route */
const documentRoute = router.route("/document");
documentRoute.get(documentController.validate("get"), documentController.get);
router.get("/document/list", documentController.list);
router.post("/document/data", documentController.data);

/* News Information Route */
const newsInformationRoute = router.route("/news-information");
newsInformationRoute.get(newsInformationController.validate("get"), newsInformationController.get);
router.get("/news-information/list", newsInformationController.list);
router.post("/news-information/data", newsInformationController.data);

/* Video Route */
const videoRoute = router.route("/video");
videoRoute.get(videoController.validate("get"), videoController.get);
router.get("/video/list", videoController.list);
router.post("/video/data", videoController.data);

/* Peringatan Dini Route */
const peringatanDiniRoute = router.route("/peringatan-dini");
peringatanDiniRoute.post(peringatanDiniController.validate("create"), peringatanDiniController.create);
peringatanDiniRoute.get(peringatanDiniController.validate("get"), peringatanDiniController.get);
router.get("/peringatan-dini/list", peringatanDiniController.list);
router.post("/peringatan-dini/data", peringatanDiniController.data);
// peringatanDiniRoute.patch(peringatanDiniController.validate("update"), peringatanDiniController.update);
// peringatanDiniRoute.delete(peringatanDiniController.validate("delete"), peringatanDiniController.delete);

/* Faq Category Route */
const faqCategoryRoute = router.route("/faq-category");
faqCategoryRoute.get(faqCategoryController.validate("get"), faqCategoryController.get);
router.get("/faq-category/list", faqCategoryController.list);
router.post("/faq-category/data", faqCategoryController.data);

/* Faq Route */
const faqRoute = router.route("/faq");
faqRoute.get(faqController.validate("get"), faqController.get);
router.get("/faq/list", faqController.list);
router.post("/faq/data", faqController.data);

/* API Pantau Banjir */
const apiRoute = router.route("/api-banjir");
apiRoute.get(apiController.validate("get"), apiController.get);
// router.get("/api-banjir/list", apiController.list);

/* Slider Route */
const sliderRoute = router.route("/slider");
sliderRoute.get(sliderController.validate("get"), sliderController.get);
router.get("/slider/list", sliderController.list);
router.post("/slider/data", sliderController.data);

/* Galler Route */
router.get("/gallery/listPerYear", galleryController.listPerYear);
router.get("/gallery/listPerMonth", galleryController.listPerMonth);
router.get("/gallery/listByMonthYear", galleryController.listByMonthYear);
router.post("/gallery/data", galleryController.data);

/*  Visitor Route */
// router.get("/visitor", visitorController.get);

/* RainFall Excel */
router.get("/rainfall/export", rainFallExcelController.generate);
router.get("/rainfall/export-filter", rainFallExcelController.exportFilter);

/* Current TimeStamp */
router.get("/timestamp/getcurr", currentTimeStampController.getTimestamp);

module.exports = router;
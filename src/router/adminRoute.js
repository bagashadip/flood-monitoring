const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const userController = require("../app/admin/userManagement/userController");
const userRoleController = require("../app/admin/userManagement/userRoleController");
const actionController = require("../app/admin/userManagement/actionController");
const roleController = require("../app/admin/userManagement/roleController");
const moduleController = require("../app/admin/userManagement/moduleController");
const zoneController = require("../app/admin/userManagement/zoneController");
const statusController = require("../app/admin/workflow/statusController");
const workflowController = require("../app/admin/workflow/workflowController");
const workflowProcessController = require("../app/admin/workflow/workflowProcessController");
const workflowProcessStatusController = require("../app/admin/workflow/workflowProcessStatusController");
const fileCategoryController = require("../app/admin/file/fileCategoryController");
const fileController = require("../app/admin/file/fileController");
const peringatanDiniController = require("../app/admin/api_cms/peringatanDiniController");
const graphicInfoController = require("../app/admin/media/graphicInfoController");
const disasterCategoryController = require("../app/admin/media/disasterCategoryController");
const newsInformationController = require("../app/admin/media/newsInformationController");
const videoController = require("../app/admin/media/videoController");
const documentController = require("../app/admin/media/documentController");
const faqCategoryController = require("../app/admin/faq/faqCategoryController");
const faqController = require("../app/admin/faq/faqController");
const sliderController = require("../app/admin/layout/sliderController");
const imageCategoryController = require("../app/admin/media/imageCategoryController");
const galleryController = require("../app/admin/media/galleryController");
const rainFallController = require("../app/admin/integration/rainFallController");
const territoryController = require("../app/admin/master/territoryController");
const rainFallExcelController = require("../app/admin/report/rainFallExcelController");
const router = express.Router();

router.use(authMiddleware);

/* User Route */
const userRoute = router.route("/user");
userRoute.get(userController.validate("get"), userController.get);
userRoute.post(userController.validate("create"), userController.create);
userRoute.patch(userController.validate("update"), userController.update);
userRoute.delete(userController.validate("delete"), userController.delete);
router.post("/user/data", userController.data);
router.post(
  "/user/change-password",
  userController.validate("changePassword"),
  userController.changePassword
);
router.post(
  "/user/change-password-admin",
  userController.validate("changePasswordAdmin"),
  userController.changePasswordAdmin
);
router.patch(
  "/user/update-profile",
  userController.validate("updateProfile"),
  userController.updateProfile
);
router.get("/user/info", userController.info);

/* User Role */
const userRoleRoute = router.route("/user-role");
userRoleRoute.get(userRoleController.validate("get"), userRoleController.get);
userRoleRoute.post(
  userRoleController.validate("create"),
  userRoleController.create
);
userRoleRoute.patch(
  userRoleController.validate("update"),
  userRoleController.update
);
userRoleRoute.delete(
  userRoleController.validate("delete"),
  userRoleController.delete
);
router.post("/user-role/data", userRoleController.data);
router.get("/user-role/permission", userRoleController.permission);
router.get("/user-role/list", userRoleController.list);
router.post("/user-role/switch-zone", userRoleController.switchZone);
router.post("/user-role/switch-role", userRoleController.switchRole);

/* Action Route */
const actionRoute = router.route("/action");
actionRoute.get(actionController.validate("get"), actionController.get);
actionRoute.post(actionController.validate("create"), actionController.create);
actionRoute.patch(actionController.validate("update"), actionController.update);
actionRoute.delete(
  actionController.validate("delete"),
  actionController.delete
);
router.post("/action/data", actionController.data);
router.get("/action/list", actionController.list);

/* Role Route */
const roleRoute = router.route("/role");
roleRoute.get(roleController.validate("get"), roleController.get);
roleRoute.post(roleController.validate("create"), roleController.create);
roleRoute.patch(roleController.validate("update"), roleController.update);
roleRoute.delete(roleController.validate("delete"), roleController.delete);
router.post("/role/data", roleController.data);
router.get("/role/list", roleController.list);

/* Module Route */
const moduleRoute = router.route("/module");
moduleRoute.get(moduleController.validate("get"), moduleController.get);
moduleRoute.post(moduleController.validate("create"), moduleController.create);
moduleRoute.patch(moduleController.validate("update"), moduleController.update);
moduleRoute.delete(
  moduleController.validate("delete"),
  moduleController.delete
);
router.post("/module/data", moduleController.data);
router.get("/module/list", moduleController.list);

/* Zone Route */
const zoneRoute = router.route("/zone");
zoneRoute.get(zoneController.validate("get"), zoneController.get);
zoneRoute.post(zoneController.validate("create"), zoneController.create);
zoneRoute.patch(zoneController.validate("update"), zoneController.update);
zoneRoute.delete(zoneController.validate("delete"), zoneController.delete);
router.post("/zone/data", zoneController.data);

/* Status Route */
const statusRoute = router.route("/status");
statusRoute.get(statusController.validate("get"), statusController.get);
statusRoute.post(statusController.validate("create"), statusController.create);
statusRoute.patch(statusController.validate("update"), statusController.update);
statusRoute.delete(
  statusController.validate("delete"),
  statusController.delete
);
router.post("/status/data", statusController.data);
router.get("/status/list", statusController.list);

/* Workflow Route */
const workflowRoute = router.route("/workflow");
workflowRoute.get(workflowController.validate("get"), workflowController.get);
workflowRoute.post(
  workflowController.validate("create"),
  workflowController.create
);
workflowRoute.patch(
  workflowController.validate("update"),
  workflowController.update
);
workflowRoute.delete(
  workflowController.validate("delete"),
  workflowController.delete
);
router.post("/workflow/data", workflowController.data);
router.get("/workflow/list", workflowController.list);

/* Workflow Process Route */
const workflowProcessRoute = router.route("/workflow-process");
workflowProcessRoute.get(
  workflowProcessController.validate("get"),
  workflowProcessController.get
);
workflowProcessRoute.post(
  workflowProcessController.validate("create"),
  workflowProcessController.create
);
workflowProcessRoute.patch(
  workflowProcessController.validate("update"),
  workflowProcessController.update
);
workflowProcessRoute.delete(
  workflowProcessController.validate("delete"),
  workflowProcessController.delete
);
router.post("/workflow-process/data", workflowProcessController.data);

/* Workflow Process Status */
const workflowProcessStatusRoute = router.route("/workflow-process-status");
workflowProcessStatusRoute.get(
  workflowProcessStatusController.validate("get"),
  workflowProcessStatusController.get
);
workflowProcessStatusRoute.post(
  workflowProcessStatusController.validate("create"),
  workflowProcessStatusController.create
);
workflowProcessStatusRoute.patch(
  workflowProcessStatusController.validate("update"),
  workflowProcessStatusController.update
);
workflowProcessStatusRoute.delete(
  workflowProcessStatusController.validate("delete"),
  workflowProcessStatusController.delete
);
router.post(
  "/workflow-process-status/data",
  workflowProcessStatusController.data
);

/* File Category Route */
const fileCategoryRoute = router.route("/file-category");
fileCategoryRoute.get(
  fileCategoryController.validate("get"),
  fileCategoryController.get
);
fileCategoryRoute.post(
  fileCategoryController.validate("create"),
  fileCategoryController.create
);
fileCategoryRoute.patch(
  fileCategoryController.validate("update"),
  fileCategoryController.update
);
fileCategoryRoute.delete(
  fileCategoryController.validate("delete"),
  fileCategoryController.delete
);
router.post("/file-category/data", fileCategoryController.data);
router.get("/file-category/list", fileCategoryController.list);

/* File Category Route */
const fileRoute = router.route("/file");
fileRoute.get(fileController.validate("get"), fileController.get);
router.post("/file/data", fileController.data);

/* GraphicInfo Category Route */
const disasterCategoryRoute = router.route("/disaster-category");
disasterCategoryRoute.get(
  disasterCategoryController.validate("get"),
  disasterCategoryController.get
);
disasterCategoryRoute.post(
  disasterCategoryController.validate("create"),
  disasterCategoryController.create
);
disasterCategoryRoute.patch(
  disasterCategoryController.validate("update"),
  disasterCategoryController.update
);
disasterCategoryRoute.delete(
  disasterCategoryController.validate("delete"),
  disasterCategoryController.delete
);
router.post("/disaster-category/data", disasterCategoryController.data);
router.get("/disaster-category/list", disasterCategoryController.list);
/* GraphicInfo Category Route */

/* GraphicInfo Route */
const graphicInfoRoute = router.route("/graphicinfo");
graphicInfoRoute.get(
  graphicInfoController.validate("get"),
  graphicInfoController.get
);
graphicInfoRoute.post(
  graphicInfoController.validate("create"),
  graphicInfoController.create
);
graphicInfoRoute.patch(
  graphicInfoController.validate("update"),
  graphicInfoController.update
);
graphicInfoRoute.delete(
  graphicInfoController.validate("delete"),
  graphicInfoController.delete
);
router.post("/graphicinfo/data", graphicInfoController.data);
router.get("/graphicinfo/list", graphicInfoController.list);
/* GraphicInfo Route */

/* News Route */
const newsInformationRoute = router.route("/news-information");
newsInformationRoute.get(
  newsInformationController.validate("get"),
  newsInformationController.get
);
newsInformationRoute.post(
  newsInformationController.validate("create"),
  newsInformationController.create
);
newsInformationRoute.patch(
  newsInformationController.validate("update"),
  newsInformationController.update
);
newsInformationRoute.delete(
  newsInformationController.validate("delete"),
  newsInformationController.delete
);
router.post("/news-information/data", newsInformationController.data);
router.get("/news-information/list", newsInformationController.list);
/* News Route */

/* Video Route */
const videoRoute = router.route("/video");
videoRoute.get(
  videoController.validate("get"),
  videoController.get
);
videoRoute.post(
  videoController.validate("create"),
  videoController.create
);
videoRoute.patch(
  videoController.validate("update"),
  videoController.update
);
videoRoute.delete(
  videoController.validate("delete"),
  videoController.delete
);
router.post("/video/data", videoController.data);
router.get("/video/list", videoController.list);
/* Video Route */

/* Document Route */
const documentRoute = router.route("/document");
documentRoute.get(
  documentController.validate("get"),
  documentController.get
);
documentRoute.post(
  documentController.validate("create"),
  documentController.create
);
documentRoute.patch(
  documentController.validate("update"),
  documentController.update
);
documentRoute.delete(
  documentController.validate("delete"),
  documentController.delete
);
router.post("/document/data", documentController.data);
router.get("/document/list", documentController.list);
/* Document Route */

/* Peringatan Dini Route */
const peringatanDiniRoute = router.route("/peringatan-dini");
peringatanDiniRoute.get(peringatanDiniController.validate("get"), peringatanDiniController.get);
peringatanDiniRoute.post(peringatanDiniController.validate("create"), peringatanDiniController.create);
peringatanDiniRoute.patch(peringatanDiniController.validate("update"), peringatanDiniController.update);
peringatanDiniRoute.delete(peringatanDiniController.validate("delete"), peringatanDiniController.delete);
router.post("/peringatan-dini/data", peringatanDiniController.data);
/* Peringatan Dini Route */

/* Faq Category Route */
const faqCategoryRoute = router.route("/faq-category");
faqCategoryRoute.get(
  faqCategoryController.validate("get"),
  faqCategoryController.get
);
faqCategoryRoute.post(
  faqCategoryController.validate("create"),
  faqCategoryController.create
);
faqCategoryRoute.patch(
  faqCategoryController.validate("update"),
  faqCategoryController.update
);
faqCategoryRoute.delete(
  faqCategoryController.validate("delete"),
  faqCategoryController.delete
);
router.post("/faq-category/data", faqCategoryController.data);
router.get("/faq-category/list", faqCategoryController.list);
/* Faq Category Route */

/* Faq Route */
const faqRoute = router.route("/faq");
faqRoute.get(
  faqController.validate("get"),
  faqController.get
);
faqRoute.post(
  faqController.validate("create"),
  faqController.create
);
faqRoute.patch(
  faqController.validate("update"),
  faqController.update
);
faqRoute.delete(
  faqController.validate("delete"),
  faqController.delete
);
router.post("/faq/data", faqController.data);
router.get("/faq/list", faqController.list);
/* Faq Route */

/* Slider Route */
const sliderRoute = router.route("/slider");
sliderRoute.get(
  sliderController.validate("get"),
  sliderController.get
);
sliderRoute.post(
  sliderController.validate("create"),
  sliderController.create
);
sliderRoute.patch(
  sliderController.validate("update"),
  sliderController.update
);
sliderRoute.delete(
  sliderController.validate("delete"),
  sliderController.delete
);
router.post("/slider/data", sliderController.data);
router.get("/slider/list", sliderController.list);
/* Slider Route */

/* Image Gallery Category Route */
const imageCategoryRoute = router.route("/image-category");
imageCategoryRoute.get(
  imageCategoryController.validate("get"),
  imageCategoryController.get
);
imageCategoryRoute.post(
  imageCategoryController.validate("create"),
  imageCategoryController.create
);
imageCategoryRoute.patch(
  imageCategoryController.validate("update"),
  imageCategoryController.update
);
imageCategoryRoute.delete(
  imageCategoryController.validate("delete"),
  imageCategoryController.delete
);
router.post("/image-category/data", imageCategoryController.data);
router.get("/image-category/list", imageCategoryController.list);
/* Image Gallery Category Route */

/* Gallery Route */
const galleryRoute = router.route("/gallery");
galleryRoute.get(
  galleryController.validate("get"),
  galleryController.get
);
galleryRoute.post(
  galleryController.validate("create"),
  galleryController.create
);
galleryRoute.patch(
  galleryController.validate("update"),
  galleryController.update
);
galleryRoute.delete(
  galleryController.validate("delete"),
  galleryController.delete
);
router.post("/gallery/data", galleryController.data);
router.get("/gallery/list", galleryController.list);
/* Gallery Route */

/* Rain Fall Route */
const rainFallRoute = router.route("/rain-fall");
rainFallRoute.get(
  rainFallController.validate("get"),
  rainFallController.get
);
rainFallRoute.post(
  rainFallController.validate("create"),
  rainFallController.create
);
rainFallRoute.patch(
  rainFallController.validate("update"),
  rainFallController.update
);
rainFallRoute.delete(
  rainFallController.validate("delete"),
  rainFallController.delete
);
router.post("/rain-fall/data", rainFallController.data);
router.get("/rain-fall/list", rainFallController.list);
/* Rain Fall Route */

/* RainFall Excel */
router.get("/rainfall/export", rainFallExcelController.generate);
router.get("/rain-fall/export-filter", rainFallExcelController.exportFilter);
router.post("/rain-fall/export-filter/data", rainFallExcelController.data);

/* Terrotory Route */
const cityRoute = router.route("/city");
cityRoute.get(
  territoryController.validate("getCityById"),
  territoryController.getCityById
);

const districtRoute = router.route("/district");
districtRoute.get(
  territoryController.validate("getDistrictById"),
  territoryController.getDistrictById
);

const villageRoute = router.route("/village");
villageRoute.get(
  territoryController.validate("getVillageById"),
  territoryController.getVillageById
);
router.get("/city/list", territoryController.listCity);
router.get("/district/list", territoryController.listDistrict);
router.get("/village/list", territoryController.listVillage);


module.exports = router;

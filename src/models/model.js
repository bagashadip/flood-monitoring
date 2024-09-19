const Sequelize = require("sequelize");
const sequelize = require("../util/database");

const mUser = require("./user");
const mRole = require("./role");
const mZone = require("./zone");
const mUserRole = require("./userRole");
const mModule = require("./module");
const mAction = require("./action");
const mStatus = require("./status");
const mWorkflow = require("./workflow");
const mWorkflowProcess = require("./workflowProcess");
const mWorkflowProcessStatus = require("./workflowProcessStatus");
const mFileCategory = require("./filecategory");
const mFile = require("./file");
const mPeringatanDini = require("./peringatanDini");
const mGraphicInfo = require("./graphicInfo");
const mDisasterCategory = require("./disasterCategory");
const mNewsInformation = require("./newsInformation");
const mVideo = require("./video");
const mDocument = require("./document");
const mFaqCategory = require("./faqCategory");
const mFaq = require("./faq");
const mSlider = require("./slider");
const mImageCategory = require("./imageCategory");
const mGallery = require("./gallery");
const mRainFall = require("./rainFall");
const mCity = require("./city");
const mDisctrict = require("./district");
const mVillage = require("./village");
const mPeringatanDiniApi = require("./peringatanDiniApi");
const mPrakicu = require("./prakicu");

const User = mUser(sequelize, Sequelize);
const Role = mRole(sequelize, Sequelize);
const Zone = mZone(sequelize, Sequelize);
const UserRole = mUserRole(sequelize, Sequelize);
const Module = mModule(sequelize, Sequelize);
const Action = mAction(sequelize, Sequelize);
const Status = mStatus(sequelize, Sequelize);
const Workflow = mWorkflow(sequelize, Sequelize);
const WorkflowProcess = mWorkflowProcess(sequelize, Sequelize);
const WorkflowProcessStatus = mWorkflowProcessStatus(sequelize, Sequelize);
const FileCategory = mFileCategory(sequelize, Sequelize);
const File = mFile(sequelize, Sequelize);
const PeringatanDini = mPeringatanDini(sequelize, Sequelize);
const GraphicInfo = mGraphicInfo(sequelize, Sequelize);
const DisasterCategory = mDisasterCategory(sequelize, Sequelize);
const NewsInformation = mNewsInformation(sequelize, Sequelize);
const Video = mVideo(sequelize, Sequelize);
const Document = mDocument(sequelize, Sequelize);
const FaqCategory = mFaqCategory(sequelize, Sequelize);
const Faq = mFaq(sequelize, Sequelize);
const Slider = mSlider(sequelize, Sequelize);
const ImageCategory = mImageCategory(sequelize, Sequelize);
const Gallery = mGallery(sequelize, Sequelize);
const RainFall = mRainFall(sequelize, Sequelize);
const City = mCity(sequelize, Sequelize);
const District = mDisctrict(sequelize, Sequelize);
const Village = mVillage(sequelize, Sequelize);
const PeringatanDiniApi = mPeringatanDiniApi(sequelize, Sequelize);
const Prakicu = mPrakicu(sequelize, Sequelize);

// Define Relations
User.hasMany(UserRole);
Zone.hasMany(UserRole);
UserRole.belongsTo(User, {
  foreignKey: "userId",
});
UserRole.belongsTo(Zone, {
  foreignKey: "zoneId",
});
Role.hasMany(WorkflowProcess, { foreignKey: "roleId" });
Workflow.hasMany(WorkflowProcess, { foreignKey: "workflowId" });
WorkflowProcess.belongsTo(Workflow, { foreignKey: "workflowId" });
WorkflowProcess.belongsTo(Role, { foreignKey: "roleId" });
WorkflowProcess.hasMany(WorkflowProcessStatus, {
  foreignKey: "workflowProcessId",
});
WorkflowProcessStatus.belongsTo(WorkflowProcess, {
  foreignKey: "workflowProcessId",
});
Status.hasMany(WorkflowProcessStatus, { foreignKey: "status" });
WorkflowProcessStatus.belongsTo(Status, {
  foreignKey: "status",
  as: "statusSlug",
  targetKey: "slug",
});
FileCategory.hasMany(File);
File.belongsTo(FileCategory, { foreignKey: "fileCategoryId" });

GraphicInfo.belongsTo(DisasterCategory, {
  foreignKey: "category",
  as: "categoryName",
  targetKey: "slug"
});

GraphicInfo.belongsTo(File, {
  foreignKey: "image_file",
  as: "imagePath"
});

GraphicInfo.belongsTo(File, {
  foreignKey: "pdf_file",
  as: "pdfPath"
});

NewsInformation.belongsTo(DisasterCategory, {
  foreignKey: "category",
  as: "categoryName",
  targetKey: "slug"
});

Status.hasMany(NewsInformation, { foreignKey: "status" });
NewsInformation.belongsTo(Status, {
  foreignKey: "status",
  as: "tstatus",
  targetKey: "slug",
});

NewsInformation.belongsTo(File, {
  as: 'imagePath',
  foreignKey: "news_image",
});

Status.hasMany(Video, { foreignKey: "status" });
Video.belongsTo(Status, {
  foreignKey: "status",
  as: "tstatus",
  targetKey: "slug",
});

Video.belongsTo(File, {
  as: 'videoPath',
  foreignKey: "video",
});

Document.belongsTo(DisasterCategory, {
  foreignKey: "category",
  as: "categoryName",
  targetKey: "slug"
});

Document.belongsTo(File, {
  as: 'documentPath',
  foreignKey: "document_file",
});

FaqCategory.belongsTo(DisasterCategory, {
  foreignKey: "disaster_category",
  as: "disasterCategory",
  targetKey: "slug"
});

Faq.belongsTo(FaqCategory, {
  foreignKey: "faq_category",
  as: "faqCategory",
  targetKey: "slug"
});

Status.hasMany(Slider, { foreignKey: "status" });
Slider.belongsTo(Status, {
  foreignKey: "status",
  as: "tstatus",
  targetKey: "slug",
});

Slider.belongsTo(File, {
  as: 'imagePath',
  foreignKey: "image",
});

Gallery.belongsTo(ImageCategory, {
  foreignKey: "image_category",
  as: "imageCategory",
  targetKey: "slug"
});

Gallery.belongsTo(File, {
  as: 'imagePath',
  foreignKey: "image",
});


async function authenticate() {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}
authenticate();

module.exports = {
  User,
  Role,
  Zone,
  UserRole,
  Module,
  Action,
  Status,
  Workflow,
  WorkflowProcess,
  WorkflowProcessStatus,
  FileCategory,
  File,
  PeringatanDini,
  GraphicInfo,
  DisasterCategory,
  NewsInformation,
  Video,
  Document,
  FaqCategory,
  Faq,
  Slider,
  ImageCategory,
  Gallery,
  RainFall,
  City,
  District,
  Village,
  PeringatanDiniApi,
  Prakicu
};

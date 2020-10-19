module.exports = {
  port: 3000,
  timeout: 60000,
  timezone: "Asia/Jakarta",
  assetDir: "../public",
  whitelistUrl: ["http://localhost:8080"],
  url: "http://localhost:3000",
  fileUrl: "http://localhost:3000/uploads",
  maxFileSize: 1024 * 1024 * 3,
  allowedFileType: ["image/png", "image/jpeg", "application/pdf", "video/mp4"],
};

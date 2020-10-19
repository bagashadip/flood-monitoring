module.exports = {
  port: 3000,
  timeout: 60000,
  timezone: "Asia/Jakarta",
  assetDir: "../public",
  whitelistUrl: ["http://localhost:8080", "https://dev-pantaubanjir.jakarta.go.id"],
  url: "https://dev-pantaubanjir.jakarta.go.id/server",
  fileUrl: "https://dev-pantaubanjir.jakarta.go.id/server/uploads",
  maxFileSize: 1024 * 1024 * 3,
  allowedFileType: ["image/png", "image/jpeg", "application/pdf", "video/mp4"],
};

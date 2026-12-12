const git = require("git-rev-sync");
const os = require("node:os");
const fs = require("fs");

const BUILD_INFO = {
  build_platform: os.platform(),
  platform_release: os.release(),
  time: new Date(),
  branch: git.branch(),
  commit: git.short(),
  last_update: git.date()
};

console.log(BUILD_INFO);

const data = JSON.stringify(BUILD_INFO);
fs.writeFileSync("src/prebuild.json", data);

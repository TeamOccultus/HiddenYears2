const git = require('git-rev-sync');
const os = require('node:os');

const BUILD_INFO = {
  platform: os.platform(),
  platform_release: os.release(),
  cpu: os.cpus()[0],
  time: new Date(),
  branch: git.branch(),
  commit: git.short(),
  last_update: git.date()
}

console.log(BUILD_INFO);
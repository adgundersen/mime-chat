const { app } = require("electron");

const DOMAIN = "crimata.com";
const PORT = 8760;

module.exports = {

PLATFORM: app.isPackaged ? `http://app.${DOMAIN}` : `http://localhost:${PORT}`,
API: `https://${DOMAIN}/api`

}

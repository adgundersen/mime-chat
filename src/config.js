const { app } = require("electron");

const DOMAIN = "crimata.com";

module.exports = {

PLATFORM: app.isPackaged ? `http://app.${DOMAIN}` : `http://localhost:8760`,
API: app.isPackaged ? `https://${DOMAIN}/api` : `http://localhost:8761`

}

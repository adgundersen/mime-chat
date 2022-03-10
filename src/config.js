const { app } = require("electron");

const DOMAIN = "crimata.com";

const prod = !process.defaultApp;

module.exports = {
    PLATFORM: prod ? `http://app.${DOMAIN}` : `http://localhost:8760`,
    API: prod ? `https://${DOMAIN}/api` : `http://localhost:8761`
}

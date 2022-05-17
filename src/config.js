const { app } = require("electron");

const DOMAIN = "crimata.com";

const prod = !process.defaultApp;
// const prod = true;

module.exports = {
    PLATFORM: prod ? `https://app.${DOMAIN}` : `http://localhost:8760`,
    API: prod ? `https://${DOMAIN}/api` : `http://localhost:8761`
}

const { app } = require("electron");

const DOMAIN = "crimata.com";

/* If PROD env variable exists */
const prod = process.env.PROD;

module.exports = {
    PLATFORM: prod ? `https://app.${DOMAIN}` : `http://localhost:8760`,
    API: prod ? `https://${DOMAIN}/api` : `http://localhost:8761`
}

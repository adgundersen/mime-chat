const axios = require('axios').default;

const config = require("./config");

const baseUrl = config.BUSINESS_URL + config.BUSINESS_PREFIX;

async function postLogin(email, password)
{
    try {
        const res = await axios.post(baseUrl + "/account/login", {
            email: email, password: password
        });
        return res.data;
    } catch (e) {
        return false;
    }
}

exports.postLogin = postLogin;
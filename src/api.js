const axios = require('axios').default;

const config = require("./config");

async function postLogin(email, password)
{
    try {
        const res = await axios.post(config.API + "/login", {
            email: email, password: password
        });
        return res.data;
    } catch (e) {
        return false;
    }
}

exports.postLogin = postLogin;
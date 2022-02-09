const { ipcMain } = require("electron");

const store = require("./utils/store");
const { postLogin } = require("./api");
const { launchSession, endSession } = require("./session");
const { backgroundMitt, ipcEmit } = require("./utils/emitter");

store.set("account", "0000");

async function login(_e, email, password) 
{
    const res = await postLogin(email, password);
    if (res) 
    {
        const account = res.token;
        store.set("account", account);
        ipcEmit("set-account", account);

        launchSession(account);

        return true;
    } 
    else
    {
        return false;
    }
};

function logout(reason)
{
    store.delete("account");
    ipcEmit("set-account", false, reason);
    endSession();
};

function initAccount()
{
    ipcMain.handle("login", login);
    ipcMain.on("logout", logout);

    const account = store.get("account");
    if (account) launchSession(account);
}

backgroundMitt.on("logout", (reason) => logout(reason));

exports.initAccount = initAccount;

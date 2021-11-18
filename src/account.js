const { ipcMain } = require("electron");

const store = require("./utils/store");
const { postLogin } = require("./api");
const { ipcEmit } = require("./utils/emitter");
const { launchSession, endSession } = require("./session");

// store.set("account", "smith12@gmail.com");
store.set("account", "gundersena@crimata.com");
// store.delete("account");

async function login(_e, email, password) 
{
    const res = await postLogin(email, password);
    if (res) 
    {
        const account = res.crimataId;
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

function logout()
{
    store.delete("account");
    ipcEmit("set-account", false);
    endSession();
};

function initAccount()
{
    ipcMain.handle("login", login);
    ipcMain.on("logout", logout);

    const account = store.get("account");
    if (account) launchSession(account);
}

exports.initAccount = initAccount;

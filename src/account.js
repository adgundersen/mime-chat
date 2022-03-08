const { ipcMain } = require("electron");

const { post } = require("./api");
const store = require("./utils/store");
const { launchSession, endSession } = require("./session");
const { backgroundMitt, ipcEmit } = require("./utils/emitter");

async function auth(_e, creds) 
{
    const { error, data } = await post("/auth", creds);

    if (error)
    {
        return data;
    }

    store.set("account", data);
    ipcEmit("account", data);
    launchSession(data);
};

function logout(_e, reason)
{
    store.delete("account");
    ipcEmit("account", false, reason);
    endSession();
};

function initAccount()
{
    ipcMain.handle("auth", auth);
    ipcMain.on("logout", logout);

    const account = store.get("account");
    if (account) launchSession(account);

    for (let i = 0; i < 10; i++)
    {
        setTimeout(() => {
            console.log("Testing Main to Render IPC");
            ipcEmit("test");
        }, 1000 * i)
    }

    ipcMain.on("test", () => console.log("Received from Render!"));

}

backgroundMitt.on("logout", (reason) => logout(null, reason));


exports.initAccount = initAccount;

const { Notification, ipcMain } = require("electron");

const store = require("./utils/store");
const { backgroundMitt, ipcEmit } = require("./utils/emitter");
const { connectToPlatform, disconnectFromPlatform } = require("./io");
const { initAudio, terminateAudio, playback, streamState } = require("./audio");

let ui; /* wait to receive ui from the platform */

const updateQueue = [];

let processContentId;

backgroundMitt.on("ws-message", (message) => 
{
    console.log(message)
    if (message.hasOwnProperty("ui"))
    {
        console.log("INITING UI")
        ui = message.ui;
        ipcEmit("ui-init", ui);
    }
    else
    {
        updateQueue.push(message);
    }
});

function handleMessage()
{
    if (!streamState.pb && !streamState.rec) /* if user is not "busy" */
    {
        const message = updateQueue.shift();
        if (message)
        {
            let index = ui.findIndex(m => m.id === message.id);

            if (index >= 0)
            {
                ui[index] = message;
            }
            else
            {
                ui.push(message)
            }

            if (message.modifier === "ai" && !store.get("focus"))
            {
                new Notification({title: message.context, body: message.content}).show();
            }

            if (message.audio) playback(message.audio, message.id);

            ipcEmit("ui-update", message);
        }
    }
}

function launchSession(account)
{
    connectToPlatform(account);
    initAudio();
    processContentId = setInterval(handleMessage, 100);
}

function endSession()
{
    clearInterval(processContentId);
    terminateAudio();
    disconnectFromPlatform();
    ui = null;
}

ipcMain.on("messenger", () => {
    if (ui) {
        ipcEmit("ui-init", ui);
    }
});

exports.launchSession = launchSession;
exports.endSession = endSession;

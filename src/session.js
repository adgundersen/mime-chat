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
    if (message.hasOwnProperty("ui"))
    {
        ui = message.ui;
        ipcEmit("ui-init", ui);
    }
    else if (message.hasOwnProperty("person"))
    {
        ui.person = message.person;
        ipcEmit("ui-update", message);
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
            let index = ui.messages.findIndex(m => m.id === message.id);

            if (index >= 0)
            {
                ui.messages[index] = message;
            }
            else
            {
                ui.messages.push(message)
            }

            if (message.modifier === "ai" && !store.get("focus"))
            {
                new Notification({title: message.context, body: message.content[message.content.length - 1]}).show();
            }

            ipcEmit("ui-update", message);

            if (message.audio) playback(message.audio, message.id);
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

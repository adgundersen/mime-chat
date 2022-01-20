const { Notification, ipcMain } = require("electron");

const store = require("./utils/store");
const { backgroundMitt, ipcEmit } = require("./utils/emitter");
const { connectToPlatform, disconnectFromPlatform } = require("./io");
const { initAudio, terminateAudio, playback, streamState } = require("./audio");

const messageQueue = [];

let processContentId;

backgroundMitt.on("message", (message) => messageQueue.push(message));

function handleUpdateQueue()
{
    if (!streamState.pb && !streamState.rec)
    {
        const update = messageQueue.shift();

        if (update)
        {
            if (update.title)
            {
                new Notification(update).show();
            }
            else if (update.audio)
            {
                playback(update);
            }
            else { ipcEmit("update", update); }
        }
    }
}

function launchSession(account)
{
    connectToPlatform(account);
    // initAudio();
    processContentId = setInterval(handleUpdateQueue, 100);
}

function endSession()
{
    clearInterval(processContentId);
    // terminateAudio();
    disconnectFromPlatform();
}

exports.launchSession = launchSession;
exports.endSession = endSession;

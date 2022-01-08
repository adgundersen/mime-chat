const { Notification, ipcMain } = require("electron");

const store = require("./utils/store");
const { backgroundMitt, ipcEmit } = require("./utils/emitter");
const { connectToPlatform, disconnectFromPlatform } = require("./io");
const { initAudio, terminateAudio, playback, streamState } = require("./audio");

let ui; /* wait to receive ui from the platform */

const messageQueue = [];

let processContentId;

/* Possible messages:
 *    - New UI (set ui)
 *    - New message (add message to ui.messages)
 *    - New content (add content to existing message)
 *    - Update person
 */
backgroundMitt.on("message", (message) => messageQueue.push(message));

function handleMessageQueue()
{
    if (!streamState.pb && !streamState.rec)
    {
        const update = messageQueue.shift();

        if (update)
        {
            console.log("Handling UI Update:", update);

            if (update.person)
            {
                ui = update;
            }
            else if (update.name)
            {
                ui.person = update;
            }
            else if (update.content)
            {
                ui.messages.push(update); 
            }
            else
            {
                ui.messages[ui.messages.length - 1].content.push(update); 
            }

            ipcEmit("message", update);

            // notify();
        }
    }
}


function notify()
{
    const message = ui.messages[ui.messages.length - 1];

    const content = message.content[message.content.length -1];

    new Notification(
    {
        title: message.context, 
        body: content.text
    }
    ).show();

    if (content.category == "audio/L16") playback(content.blob, message.id);
}

function launchSession(account)
{
    connectToPlatform(account);
    // initAudio();
    processContentId = setInterval(handleMessageQueue, 100);
}

function endSession()
{
    clearInterval(processContentId);
    // terminateAudio();
    disconnectFromPlatform();
    ui = null;
}

ipcMain.on("messenger", () => {
    if (ui) {
        ipcEmit("message", ui);
    }
});

exports.launchSession = launchSession;
exports.endSession = endSession;

// ui.messages[ui.messages.findIndex(m => m.id === message.id)].content.push(message);

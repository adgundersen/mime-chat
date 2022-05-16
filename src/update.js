const { app, autoUpdater } = require("electron");

autoUpdater.setFeedURL({ "https://crimata.com" });

async function update()
{
    await dialog.showMessageBox({
        buttons: ["Ok"],
        title: "App Update",
        detail: "A new version of the app is available"
    });

    autoUpdater.quitAndInstall();
}
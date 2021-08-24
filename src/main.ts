import { initTray } from '@/tray';
import createWindow from "@/window";
import initIpcMain from "@/ipc/index";
import  { accountAuth } from "@/account";

export default async function main() {

    /* initiate render process event listeners & handlers */
    initIpcMain();

    /* initiate tray icon in default state */
    initTray();

    /* launch browser window */
    await createWindow();

    /* try to authenticate with token */
    accountAuth();

}

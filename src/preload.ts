// All of the Node.js APIs are available in the preload process.
// It has the same sandbox as a Chrome extension.
import { ipcRenderer } from "electron";

interface Window {
  ipcRenderer: typeof ipcRenderer;
}
window.ipcRenderer = ipcRenderer;

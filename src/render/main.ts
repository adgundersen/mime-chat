
// src/main.ts

import App from "./App.vue";

import { setupAudio } from "./audio/setupAudio";
import mitt from "mitt";
import { createApp } from "vue";

import { initIpcRendererListeners } from "./ipc"


// Handle ipcMain events.
initIpcRendererListeners();

setupAudio();

// Handle events.
const emitter = mitt();

const app = createApp(App);

app.provide("mitt", emitter);
app.mount("#app");

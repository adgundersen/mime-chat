// src/main.ts

import App from "./App.vue";
import router from "./router";

import mitt from "mitt";
import { createApp } from "vue";


// Handle events.
const emitter = mitt();

const app = createApp(App)

app.use(router)
app.provide("mitt", emitter)
app.mount("#app");

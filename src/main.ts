// src/main.ts

import App from "./App.vue";

import mitt from "mitt";
import { createApp } from "vue";
require('dotenv').config()


// Handle events.
const emitter = mitt();

const app = createApp(App)

app.provide("mitt", emitter)
app.mount("#app");

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

// animation library
import anime from "animejs";

// event handler library
import mitt from "mitt";
const emitter = mitt();

createApp(App)
  .use(store)
  .use(router)
  .provide("animejs", anime)
  .provide("mitt", emitter)
  .mount("#app");

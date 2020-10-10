import { createApp, provide, inject } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import anime from "animejs";

createApp(App)
  .use(store)
  .use(router)
  .provide("animejs", anime)
  .mount("#app");

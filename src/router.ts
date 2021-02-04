import { 
    createRouter, 
    createWebHistory, 
    createWebHashHistory, 
    RouteRecordRaw 
} from "vue-router";

import Home from "./views/home.vue";
import Login from "./views/login.vue";
import Splash from "./views/splash.vue";

// Define the routes (/*) for the app here.
const routes: Array<RouteRecordRaw> = [

  {
    path: "/",
    name: "Splash",
    component: Splash
  },

  {
    path: "/home",
    name: "Home",
    component: Home
  },

  {
    path: "/sdfds",
    name: "Login",
    component: Login
  },

];

const router = createRouter({
  history: process.env.IS_ELECTRON ? createWebHashHistory() : createWebHistory(process.env.BASE_URL),
  routes
});

export default router;

import { 
    createRouter, 
    createWebHistory, 
    createWebHashHistory, 
    RouteRecordRaw 
} from "vue-router";

import Home from "./views/home.vue";
import Login from "./views/login.vue";

// Define the routes (/*) for the app here.
const routes: Array<RouteRecordRaw> = [

  {
    path: "/",
    name: "Home",
    component: Home
  },

  {
    path: "/login",
    name: "Login",
    component: Login
  },

];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;

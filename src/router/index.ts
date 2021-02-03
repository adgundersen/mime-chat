import { 
    createRouter, 
    createWebHistory, 
    createWebHashHistory, 
    RouteRecordRaw 
} from "vue-router";

import HomeIndex from "../views/home/index.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "Home",
    component: HomeIndex
  },
];

const router = createRouter({
  history: process.env.IS_ELECTRON ? createWebHashHistory() : createWebHistory(process.env.BASE_URL),
  routes
});

export default router;

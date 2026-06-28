import { createRouter, createWebHistory } from "vue-router";
import WorkGroups from "@/pages/presentations/WorkGroups.vue";
import Portfolio from "../pages/Portfolio.vue";
import Servicesite from "../pages/presentations/ServiceSite.vue";
import Mediasite from "../pages/presentations/MediaSite.vue";

const routes = [
  {
    path: "/",
    name: "Portfolio",
    component: Portfolio,
  },
 
  {
  path: '/workgroups',
  component: WorkGroups,
},
 {
    path: "/servicesite",
    component: Servicesite,
  },
  {
    path: "/mediasite",
    component: Mediasite,
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});

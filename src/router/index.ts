import { createRouter, createWebHistory } from 'vue-router';
import WorkGroupsContainer from '@/pages/containers/WorkGroups.vue';

const routes = [
  {
    path: '/',
    name: 'WorkGroups',
    component: WorkGroupsContainer,
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});

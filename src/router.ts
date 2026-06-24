import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

import DashboardView from './app/views/DashboardView.vue';
import InvestorsView from './app/views/InvestorsView.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
  },
  {
    path: '/dashboard/investors',
    name: 'investors',
    component: InvestorsView,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

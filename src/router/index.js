import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '@/views/DashboardView.vue';
import CalendarView from '@/views/CalendarView.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'dashboard',
            component: DashboardView
        },
        {
            path: '/calendar',
            name: 'calendar',
            component: CalendarView
        },
        {
            path: '/add-habit',
            name: 'add-habit',
            component: () => import('@/views/HabitFormView.vue')
        },
        {
            path: '/edit-habit/:id',
            name: 'edit-habit',
            component: () => import('@/views/HabitFormView.vue')
        },
        {
            path: '/gamification',
            name: 'gamification',
            component: () => import('@/views/GamificationView.vue')
        },
        {
            path: '/statistics',
            name: 'statistics',
            component: () => import('@/views/StatisticsView.vue')
        }
    ]
});

export default router;

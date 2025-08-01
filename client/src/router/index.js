import { createMemoryHistory, createRouter } from "vue-router";
import HomeView from '../views/HomeView.vue';

const routes = [
    { path: '/', component: HomeView },
    // { path: '/dashboard', component: DashboardView }
]

const router = createRouter({
    history: createMemoryHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        // Handle saved positions for navigation
        if (savedPosition) {
            return {
                ...savedPosition,
                behavior: 'smooth',
            }
        }

        // Handle anchor links
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
                top: 80  // Adjust this value if you have a fixed header
            }
        }

        // Default scroll behavior
        return { 
            top: 0, 
            behavior: 'smooth' 
        }
    }
})

export default router
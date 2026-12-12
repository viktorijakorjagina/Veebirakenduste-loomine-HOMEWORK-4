import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import SignupView from '../views/SignupView.vue'
import ContactsView from '../views/ContactsView.vue'
import AddPostView from '../views/AddPostView.vue'
import PostView from '../views/PostView.vue'
import { API_URL } from '../config.js'

// The list of all pages: address -> page
// requiresAuth means that the user must be logged in
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignupView
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: ContactsView
  },
  {
    path: '/add-post',
    name: 'add-post',
    component: AddPostView,
    meta: { requiresAuth: true }
  },
  {
    // :id is the id of the post
    path: '/posts/:id',
    name: 'post',
    component: PostView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// This function runs before opening a page
router.beforeEach(async (to) => {

  // Check if the requested page requires authentication
  if (to.meta.requiresAuth) {
    try {
      // Ask the server if the user has a valid JWT cookie
      const response = await fetch(`${API_URL}/auth/check`, {
        credentials: 'include'
      })

      // If the user is not logged in, redirect to Login
      if (!response.ok) {
        return '/login'
      }

    } catch (error) {
      // If the server cannot be reached, deny access
      return '/login'
    }
  }

  // Allow the user to open the requested page
  return true
})

export default router
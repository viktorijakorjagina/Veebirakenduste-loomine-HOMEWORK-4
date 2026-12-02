import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import SignupView from '../views/SignupView.vue'
import ContactsView from '../views/ContactsView.vue'
import AddPostView from '../views/AddPostView.vue'
import PostView from '../views/PostView.vue'

// The list of all pages: address -> page
const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/signup', name: 'signup', component: SignupView },
  { path: '/contacts', name: 'contacts', component: ContactsView },
  { path: '/add-post', name: 'add-post', component: AddPostView },
  // :id is the id of the post
  { path: '/posts/:id', name: 'post', component: PostView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
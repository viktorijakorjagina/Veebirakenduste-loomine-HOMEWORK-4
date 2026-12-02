import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Create the app, connect the router and show it in <div id="app">
createApp(App).use(router).mount('#app')
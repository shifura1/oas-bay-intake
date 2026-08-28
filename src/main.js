import { createApp } from 'vue'
import { createPinia } from 'pinia'

import router from './router/index.js';

// import 'bootstrap/dist/css/bootstrap.min.css'
// import 'bootstrap'

import './style.css'
import App from './App.vue'
createApp(App).use(createPinia()).use(router).mount('#app')

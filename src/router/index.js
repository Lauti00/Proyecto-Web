import { createRouter, createWebHistory } from 'vue-router'
// Importa la store de autenticación (Usando ruta relativa, ya que fallaba el alias)
import { useAuthStore } from '../stores/authStore' 

// Importa tus vistas (Usando rutas relativas para evitar problemas con Vite/alias)
import HomeView from '../views/HomeView.vue'
import ProductsList from '../views/ProductsList.vue'
import ProductDetail from '../views/ProductDetail.vue'
import ClientsView from '../views/ClientsView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/productos', name: 'Products', component: ProductsList },
  { 
    path: '/productos/:id', 
    name: 'ProductDetail', 
    component: ProductDetail, 
    props: true 
  },
  
  // Ruta protegida (Criterio E): Usa el meta field para requerir autenticación
  { 
    path: '/clientes', 
    name: 'Clients', 
    component: ClientsView, 
    meta: { requiresAuth: true } 
  }, 
  
  // 404 Not Found: Redirección simple a Home
  { path: '/:catchAll(.*)', redirect: '/' } 
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  
  // Para la Parte D: Restauración de scroll
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

// ---------------------------------------------------------------------
//                      GUARDIA GLOBAL DE RUTAS (Criterio E)
// ---------------------------------------------------------------------

router.beforeEach((to, from, next) => {
  // Inicializa la store de Pinia.
  // Esto es seguro aquí porque Pinia se inicializa en main.js antes de usar el router.
  const authStore = useAuthStore()
  
  const requiresAuth = to.meta.requiresAuth
  const isLoggedIn = authStore.isLoggedIn

  // 1. Bloquear acceso a /login si ya hay sesión
  if (to.name === 'Login' && isLoggedIn) {
    // Redirige a Home
    return next({ path: '/' })
  } 
  
  // 2. Proteger rutas que requieren autenticación
  else if (requiresAuth && !isLoggedIn) {
    // Redirige a Login
    return next({ name: 'Login' })
  } 
  
  // 3. Continuar la navegación (rutas públicas o rutas protegidas si está logueado)
  else {
    return next()
  }
})

// Exportar el router para usarlo en main.js
export default router
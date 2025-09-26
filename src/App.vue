<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-app-bar-title>Tienda de Fichajes | La Goleada</v-app-bar-title>
      <v-spacer></v-spacer>
      
      <v-toolbar-items>
        <v-btn text to="/" :class="{ 'v-btn--active': $route.path === '/' }">Inicio</v-btn>
        <v-btn text to="/productos" :class="{ 'v-btn--active': $route.path.startsWith('/productos') }">Catálogo</v-btn>
        <v-btn text to="/clientes" :class="{ 'v-btn--active': $route.path === '/clientes' }">Mi Cuenta</v-btn>

        <v-divider vertical class="mx-3"></v-divider>

        <template v-if="authStore.isLoggedIn">
            <v-chip color="white" text-color="primary" class="ml-2 font-weight-medium">
                <v-icon left>mdi-account-circle</v-icon>
                {{ authStore.user.username || authStore.user.email }} 
            </v-chip>

            <v-badge
              :content="cartStore.detailedItems.length"
              :value="cartStore.detailedItems.length > 0"
              color="accent"
              overlap
              class="mx-4"
            >
              <v-btn icon @click="drawerOpen = !drawerOpen" title="Ver Carrito">
                <v-icon>mdi-cart</v-icon>
              </v-btn>
            </v-badge>

            <v-btn text @click="logout">
              Salir
              <v-icon right>mdi-logout</v-icon>
            </v-btn>
        </template>
        
        <template v-else>
             <v-btn icon @click="drawerOpen = !drawerOpen" title="Ver Carrito" class="mr-2">
                <v-icon>mdi-cart</v-icon>
            </v-btn>
            
            <v-btn text to="/login">
              Ingresar
              <v-icon right>mdi-login</v-icon>
            </v-btn>
        </template>
      </v-toolbar-items>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <router-view 
            @add-to-cart="handleAddToCart" 
            @open-cart="drawerOpen = true"
        />
      </v-container>
    </v-main>
    
    <CartList v-model="drawerOpen" />
  </v-app>
</template>

<script setup>
import { ref } from 'vue' 
import { useRouter } from 'vue-router'

import { useAuthStore } from './stores/authStore' 
import { useCartStore } from './stores/cartStore'
import CartList from './components/CartList.vue'

const authStore = useAuthStore() 
const router = useRouter()
const cartStore = useCartStore()

const drawerOpen = ref(false)

const logout = () => {
  authStore.logout()
  router.push('/login')
}

const handleAddToCart = (productId) => {
    cartStore.addToCart(productId)
    drawerOpen.value = true 
}
</script>

<style scoped>
/* Estilo para destacar el botón de la ruta activa */
.v-btn--active {
  font-weight: bold;
  border-bottom: 2px solid white; 
}
</style>
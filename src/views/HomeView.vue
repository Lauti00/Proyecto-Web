<template>
  <v-container fluid class="fill-height bg-grey-lighten-4">
    <v-row align="center" justify="center">
      <v-col cols="12" md="8" class="text-center">
        
        <v-icon size="120" color="primary" class="mb-4">mdi-soccer-field</v-icon>
        
        <h1 class="text-h2 font-weight-bold mb-4 text-primary">
          Tienda de Fichajes | La Goleada
        </h1>
        
        <p class="text-h6 text-medium-emphasis mb-8">
          Tu destino único para merchandising de estrellas y fichajes mock.
          Explora la colección de tus jugadores favoritos y equipación de élite.
        </p>
        
        <v-row justify="center" class="mt-8">
            <v-col cols="12" sm="8" md="6" lg="5">
                <QuickRegister v-if="!authStore.isLoggedIn" />
            </v-col>
        </v-row>
        
        <v-btn
          color="accent"
          size="x-large"
          class="mt-4 mx-2"
          to="/productos"
        >
          <v-icon left>mdi-shopping</v-icon> Explorar Catálogo
        </v-btn>


        <v-card v-if="authStore.isLoggedIn" class="mt-8 pa-4 mx-auto" max-width="400" variant="tonal" color="success">
            <v-card-text>
                ¡Bienvenido de vuelta, **{{ authStore.user.email }}**! Tu pase de temporada está activo.
            </v-card-text>
            <v-btn color="success" block variant="text" to="/clientes" class="mt-2">Ir a Mi Cuenta</v-btn>
        </v-card>

      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useAuthStore } from '../stores/authStore'
// ⚡️ Importar el nuevo componente ⚡️
import QuickRegister from '../components/QuickRegister.vue'

const authStore = useAuthStore()
</script>

<style scoped>
/* Altura completa para centrar el contenido */
.fill-height {
  height: calc(100vh - 64px); /* Altura de la vista menos la app-bar */
  /* Ajuste de color para asegurar contraste con el fondo general de la app */
  background-color: #f5f5f5 !important;
}
</style>
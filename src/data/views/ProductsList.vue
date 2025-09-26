<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="text-h4 mb-4">Catálogo de Productos</h2>
      </v-col>
      
      <v-col cols="12" sm="6" md="4">
        <v-text-field
          v-model="searchText"
          label="Buscar por nombre"
          prepend-inner-icon="mdi-magnify"
          clearable
          variant="outlined"
          @update:modelValue="filterProducts"
        ></v-text-field>
      </v-col>
    </v-row>
    
    <v-row>
      <v-col v-if="filteredProducts.length === 0" cols="12">
        <v-alert
          type="info"
          icon="mdi-package-variant-closed"
          color="blue-grey-darken-1"
          variant="tonal"
        >
          No se encontraron productos que coincidan con "{{ searchText }}".
        </v-alert>
      </v-col>

      <v-col
        v-for="product in filteredProducts"
        :key="product.id"
        cols="12" sm="6" md="4" lg="3"
      >
        <v-card
          elevation="4"
          :class="{'low-stock-card': product.stock === 0}"
          class="product-card"
        >
          <v-card-title class="text-wrap">
            <router-link :to="{ name: 'ProductDetail', params: { id: product.id } }" class="text-decoration-none text-primary">
                {{ product.nombre }}
            </router-link>
          </v-card-title>

          <v-card-subtitle class="mt-1">
            Precio: ${{ product.precio.toFixed(2) }}
          </v-card-subtitle>

          <v-card-text>
            <v-chip
              size="small"
              :color="product.stock > 0 ? 'success' : 'error'"
              :variant="product.stock > 0 ? 'flat' : 'outlined'"
              :class="{'text-decoration-line-through': product.stock === 0}"
            >
              Stock: {{ product.stock > 0 ? product.stock : 'AGOTADO' }}
            </v-chip>
          </v-card-text>

          <v-card-actions>
            <v-btn
              color="primary"
              variant="flat"
              :disabled="product.stock === 0"
              @click="$emit('add-to-cart', product.id)"
            >
              Agregar al carrito
            </v-btn>
            <v-spacer></v-spacer>
             <v-btn
                icon="mdi-arrow-right-circle"
                variant="text"
                color="info"
                @click="goToDetail(product.id)"
            ></v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { mockProducts } from '@/data/products'
import { useRouter } from 'vue-router'

// Definición de eventos para la Parte B
const emit = defineEmits(['add-to-cart'])

// Búsqueda (Criterio A)
const searchText = ref('')
const products = ref(mockProducts)
const router = useRouter()

// Lógica de filtrado (computed)
const filteredProducts = computed(() => {
  if (!searchText.value) {
    return products.value
  }
  const searchLower = searchText.value.toLowerCase().trim()
  return products.value.filter(product =>
    product.nombre.toLowerCase().includes(searchLower)
  )
})

// Función para forzar la actualización del filtro al limpiar el input
const filterProducts = () => {
  // Solo reacciona al cambio de searchText, la propiedad computed lo hace automáticamente
  // Esta función queda para mantener la estructura de @update:modelValue si se usa
  console.log('Productos filtrados:', filteredProducts.value.length)
}

// Navegación programática (Parte D)
const goToDetail = (id) => {
    router.push({ name: 'ProductDetail', params: { id } })
}
</script>

<style scoped>
/* Estilo condicional para stock 0 (Criterio A) */
.low-stock-card {
  border-left: 5px solid #ff5252 !important; /* Rojo */
  opacity: 0.8;
}

.product-card {
    transition: transform 0.2s;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;
}
</style>
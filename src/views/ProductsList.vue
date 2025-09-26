<template>
  <v-container>
    <h1 class="text-h3 font-weight-bold mb-6 text-center text-primary">Catálogo de Fichajes</h1>
    
    <v-text-field
      v-model="searchText"
      label="Buscar producto por nombre"
      prepend-inner-icon="mdi-magnify"
      variant="outlined"
      clearable
      class="mb-6"
    ></v-text-field>

    <v-alert
      v-if="filteredProducts.length === 0"
      type="info"
      variant="tonal"
      class="mt-4"
    >
      No se encontraron productos que coincidan con "{{ searchText }}" o la lista está vacía.
    </v-alert>

    <v-row v-else>
      <v-col
        v-for="product in filteredProducts"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card 
          class="h-100 d-flex flex-column rounded-lg elevation-4"
          hover
          :class="{ 'border-opacity-50 border-grey-lighten-1 border-sm': product.stock === 0 }"
        >
          <v-img
            :src="product.imagenUrl"
            :alt="product.nombre"
            height="200"
            contain 
            class="d-flex align-center justify-center pa-2" 
          >
            <template v-slot:placeholder>
              <div class="d-flex align-center justify-center fill-height">
                <v-progress-circular color="grey-lighten-4" indeterminate></v-progress-circular>
              </div>
            </template>
          </v-img>

          <v-card-title 
            :class="{ 'text-decoration-line-through text-grey': product.stock === 0 }"
            class="pb-1"
          >
            {{ product.nombre }}
          </v-card-title>
          
          <v-card-text class="flex-grow-1 py-1">
            <p class="text-h6 text-primary mb-2">${{ product.precio.toFixed(2) }}</p>
            
            <v-chip 
              :color="product.stock > 0 ? 'success' : 'error'" 
              size="small" 
              class="mb-2"
            >
              {{ product.stock > 0 ? `Stock: ${product.stock}` : 'AGOTADO' }}
            </v-chip>
          </v-card-text>
          
          <v-spacer></v-spacer>

          <v-card-actions class="pt-0 d-flex justify-space-between align-center px-4 pb-4">
            <v-btn 
              variant="text" 
              color="info" 
              size="small" 
              @click="router.push(`/productos/${product.id}`)"
            >
              Ver Detalle
            </v-btn>
            
            <v-btn 
              color="accent" 
              :disabled="product.stock === 0" 
              size="large"
              @click="addToCartAndOpenDrawer(product.id)"
            >
              <v-icon>mdi-cart-plus</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { mockProducts } from '../data/products' 
import { useCartStore } from '../stores/cartStore'

const router = useRouter()
const cartStore = useCartStore()

const emit = defineEmits(['open-cart']) 

const products = ref(mockProducts)
const searchText = ref('')

const filteredProducts = computed(() => {
  if (!searchText.value) {
    return products.value
  }
  const searchLower = searchText.value.toLowerCase()
  return products.value.filter(product => 
    product.nombre.toLowerCase().includes(searchLower)
  )
})

const addToCartAndOpenDrawer = (productId) => {
    cartStore.addToCart(productId) 
    emit('open-cart') 
}
</script>
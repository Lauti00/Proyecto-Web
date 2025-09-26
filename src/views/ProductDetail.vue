<template>
  <v-container class="mt-4">
    <v-btn 
      prepend-icon="mdi-arrow-left" 
      variant="text" 
      color="info" 
      @click="router.push('/productos')" 
      class="mb-4"
    >
      Volver al Catálogo
    </v-btn>

    <v-alert v-if="!product" type="warning" variant="tonal" class="mt-4">
      Producto no encontrado. El ID #{{ id }} no existe en el catálogo.
    </v-alert>

    <v-card v-else class="pa-6">
      <v-row>
        <v-col cols="12" md="5">
          <v-img 
            :src="product.imagenUrl" 
            :alt="product.nombre" 
            height="300" 
            
            contain
            
            class="rounded-lg elevation-4 d-flex align-center justify-center pa-2"
          ></v-img>
        </v-col>

        <v-col cols="12" md="7">
          <v-card-title class="text-h3 text-primary pa-0">{{ product.nombre }}</v-card-title>
          <v-card-subtitle class="text-h6 mt-2 pa-0">
             ID: {{ product.id }} | Categoría: {{ product.categoria }}
          </v-card-subtitle>
          
          <v-divider class="my-4"></v-divider>

          <p class="text-h5 font-weight-bold mb-3">Precio: ${{ product.precio.toFixed(2) }}</p>
          
          <v-chip 
            :color="product.stock > 0 ? 'success' : 'error'" 
            size="large" 
            class="mb-4"
          >
            {{ product.stock > 0 ? `Disponible: ${product.stock} unidades` : 'AGOTADO' }}
          </v-chip>
          
          <h4 class="text-h6 font-weight-medium mb-2">Detalles del Producto:</h4>
          <p class="text-body-1 text-medium-emphasis">
            {{ product.descripcion }}
          </p>

          <v-card-actions class="px-0 mt-4">
            <v-btn 
              color="accent" 
              size="large" 
              :disabled="product.stock === 0"
              @click="addToCartAndOpenDrawer(product.id)"
            >
              <v-icon left>mdi-cart-plus</v-icon> Añadir al Carrito
            </v-btn>
          </v-card-actions>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { mockProducts } from '../data/products' 
import { useCartStore } from '../stores/cartStore'

const router = useRouter()
const emit = defineEmits(['add-to-cart', 'open-cart']) 

const cartStore = useCartStore()

const props = defineProps({
  id: { type: [String, Number], required: true }
})

const product = ref(null)

const loadProduct = (productId) => {
  const numericId = Number(productId)
  const foundProduct = mockProducts.find(p => p.id === numericId)
  product.value = foundProduct || null 
}

const addToCartAndOpenDrawer = (productId) => {
    cartStore.addToCart(productId) 
    emit('open-cart')
}

onMounted(() => {
  loadProduct(props.id)
})

watch(() => props.id, (newId) => {
  loadProduct(newId)
})
</script>
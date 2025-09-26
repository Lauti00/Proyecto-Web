<template>
  <v-navigation-drawer
    v-model="drawer"
    app
    temporary
    location="right"
    width="400"
    :elevation="10"
  >
    <v-list-item class="pa-4 bg-primary text-white">
      <v-list-item-title class="text-h6 font-weight-bold">
        <v-icon left size="28">mdi-cart</v-icon> Tu Carrito de Fichajes
      </v-list-item-title>
    </v-list-item>

    <v-divider></v-divider>

    <v-card v-if="cartStore.isEmpty" class="ma-4 pa-4" variant="tonal" color="info">
      <v-card-text class="text-center">
        <v-icon size="48">mdi-cart-off</v-icon>
        <p class="mt-2 text-h6">El carrito está vacío. ¡Es hora de fichar!</p>
      </v-card-text>
    </v-card>

    <v-list dense v-else class="pa-2 flex-grow-1 overflow-y-auto">
      <v-list-item
        v-for="item in cartStore.detailedItems"
        :key="item.productId"
        class="mb-3 rounded-lg elevation-1"
        :class="{ 'border-sm border-error': item.quantity >= item.stock }"
        :style="{ 'background-color': item.quantity >= item.stock ? '#ffebee' : '' }"
      >
        <div class="d-flex flex-column w-100 pa-2">
            
            <div class="d-flex justify-space-between align-start">
                <div>
                    <v-list-item-title class="font-weight-medium">{{ item.nombre }}</v-list-item-title>
                    <v-list-item-subtitle class="text-caption">
                        $ {{ item.precio.toFixed(2) }} c/u
                    </v-list-item-subtitle>
                    <v-chip
                        v-if="item.quantity >= item.stock"
                        color="error"
                        size="x-small"
                        class="mt-1"
                        label
                    >
                        Stock máximo alcanzado
                    </v-chip>
                </div>
                <span class="ml-4 font-weight-bold text-end text-body-1" style="min-width: 70px;">
                    ${{ item.subtotal.toFixed(2) }}
                </span>
            </div>
            
            <div class="d-flex align-center justify-end mt-2">
                
                <v-btn
                  icon="mdi-minus"
                  size="small"
                  variant="text"
                  @click="cartStore.decrementQuantity(item.productId)"
                ></v-btn>
                
                <v-chip size="small" class="mx-2 font-weight-bold" color="grey-lighten-2">
                    {{ item.quantity }}
                </v-chip>
                
                <v-btn
                  icon="mdi-plus"
                  size="small"
                  variant="text"
                  color="primary"
                  @click="cartStore.incrementQuantity(item.productId)"
                  :disabled="item.quantity >= item.stock"
                ></v-btn>
            </div>
        </div>
      </v-list-item>
    </v-list>
    
    <v-card v-if="!cartStore.isEmpty" class="pa-4" :flat="true" color="grey-lighten-4">
      <div class="d-flex justify-space-between align-center text-h6 font-weight-bold">
        <span>Total General:</span>
        <span class="text-primary">${{ cartStore.total.toFixed(2) }}</span>
      </div>
      <v-btn color="success" block class="mt-4" size="large" @click="finalizePurchase">
          <v-icon left>mdi-cash-check</v-icon> Finalizar Compra
      </v-btn>
    </v-card>
    
    <v-snackbar
      v-model="purchaseConfirmed"
      color="success"
      location="top"
      :timeout="3000"
    >
      🎉 ¡Compra finalizada con éxito! Total: ${{ lastTotal.toFixed(2) }}
    </v-snackbar>

  </v-navigation-drawer>
</template>

<script setup>
import { computed, ref } from 'vue' // ⚡️ AGREGAR ref para el estado local
import { useCartStore } from '../stores/cartStore' 

const cartStore = useCartStore()

const props = defineProps({
  modelValue: Boolean
})

const emit = defineEmits(['update:modelValue'])

const drawer = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// ⚡️ ESTADO LOCAL PARA EL SNACKBAR
const purchaseConfirmed = ref(false)
const lastTotal = ref(0)


//  FUNCIÓN PARA FINALIZAR LA COMPRA 
const finalizePurchase = () => {
    // 1. Guardar el total para mostrarlo en la notificación
    lastTotal.value = cartStore.total
    
    // 2. Vaciar el carrito usando la acción de la store
    cartStore.clearCart()
    
    // 3. Mostrar la notificación de éxito
    purchaseConfirmed.value = true
    
    // Opcional: Cerrar el carrito después de la compra
    drawer.value = false
}
</script>
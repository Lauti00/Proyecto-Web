// src/stores/cartStore.js

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { mockProducts } from '../data/products'

// Función auxiliar para obtener el producto por ID
const findProductById = (productId) => {
    return mockProducts.find(p => p.id === productId)
}


export const useCartStore = defineStore('cart', () => {
  // Estado: [{ productId, quantity }]
  const items = ref([])

  // Computed: Calcular el total general
  const total = computed(() => {
    return items.value.reduce((sum, item) => {
      const product = findProductById(item.productId)
      return sum + (product ? product.precio * item.quantity : 0)
    }, 0)
  })

  // Computed: Carrito con detalles (para renderizar)
  const detailedItems = computed(() => {
    return items.value.map(item => {
      const product = findProductById(item.productId)
      if (!product) return null

      return {
        ...item,
        nombre: product.nombre,
        precio: product.precio,
        stock: product.stock, 
        subtotal: product.precio * item.quantity
      }
    }).filter(item => item !== null)
  })
  
  // Computed: Verificar si el carrito está vacío
  const isEmpty = computed(() => items.value.length === 0)

  // Acción: Agregar o aumentar cantidad
  const addToCart = (productId) => {
    const product = findProductById(productId)
    if (!product || product.stock === 0) return 

    const existingItem = items.value.find(item => item.productId === productId)
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++
        }
    } else {
        items.value.push({ productId, quantity: 1 })
    }
  }

  // Acción: Aumentar cantidad (+)
  const incrementQuantity = (productId) => {
    const item = items.value.find(item => item.productId === productId)
    const product = findProductById(productId)
    
    if (item && product) {
        if (item.quantity < product.stock) {
            item.quantity++
        }
    }
  }

  // Acción: Disminuir cantidad (-) y eliminar si llega a 0
  const decrementQuantity = (productId) => {
    const itemIndex = items.value.findIndex(item => item.productId === productId)
    
    if (itemIndex !== -1) {
      const item = items.value[itemIndex]
      
      if (item.quantity > 1) { 
        item.quantity--
      } else {
        items.value.splice(itemIndex, 1)
      }
    }
  }

  const clearCart = () => {
    items.value = []
  }

  return { 
    items, 
    total, 
    detailedItems, 
    isEmpty, 
    addToCart, 
    incrementQuantity, 
    decrementQuantity,
    clearCart 
  }
})
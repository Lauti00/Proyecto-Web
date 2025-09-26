<template>
  <v-container fluid class="fill-height justify-center">
    <v-card elevation="8" max-width="500" class="pa-5">
      <v-card-title class="text-h5 text-center">
        Registro Rápido de Cliente
      </v-card-title>
      <v-card-subtitle class="text-center mb-4">
        Simulación de un mostrador.
      </v-card-subtitle>

      <v-form ref="form" @submit.prevent="registerClient">
        <v-text-field
          v-model="clientName"
          label="Nombre del Cliente"
          required
          variant="outlined"
          prepend-inner-icon="mdi-account"
          :rules="nameRules"
        ></v-text-field>

        <v-alert
          v-if="feedbackMessage"
          :type="isSuccess ? 'success' : 'error'"
          class="mb-4"
          variant="tonal"
          closable
        >
          {{ feedbackMessage }}
        </v-alert>

        <v-btn
          type="submit"
          color="primary"
          block
          :disabled="!isNameValid"
          class="mt-3"
          :loading="loading"
        >
          <v-icon left>mdi-account-plus</v-icon> Registrar Cliente
        </v-btn>
      </v-form>
      
      <v-card-text v-if="showWelcomeMessage" class="mt-4 text-center">
        <v-divider class="mb-3"></v-divider>
        <p class="text-subtitle-1 text-success font-weight-bold">
          ¡Bienvenido/a, {{ clientName }}! 🎉
        </p>
        <p class="text-caption">Tu registro ha sido procesado (simulación).</p>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'

const clientName = ref('')
const feedbackMessage = ref('')
const isSuccess = ref(false)
const loading = ref(false)
const form = ref(null)

// Validaciones
const nameRules = [
  v => !!v || 'El nombre es obligatorio.',
  v => (v && v.length >= 3) || 'Debe tener al menos 3 caracteres.', // Criterio de mejora
]

// Propiedad computada para habilitar/deshabilitar el botón
const isNameValid = computed(() => {
    const name = clientName.value ? clientName.value.trim() : ''
    // Valida que el nombre no esté vacío y tenga >= 3 caracteres
    return name.length >= 3
})

const showWelcomeMessage = ref(false)

const registerClient = async () => {
    // 1. Validar con el formulario de Vuetify
    const { valid } = await form.value.validate()

    if (!valid) {
        feedbackMessage.value = 'Por favor, completa el nombre correctamente.'
        isSuccess.value = false
        showWelcomeMessage.value = false
        return
    }

    loading.value = true
    feedbackMessage.value = ''
    showWelcomeMessage.value = false

    // 2. Simular guardado (console.log)
    console.log(`[SIMULACIÓN] Cliente registrado: ${clientName.value}`)

    // Simular tiempo de espera
    await new Promise(resolve => setTimeout(resolve, 1500))

    loading.value = false

    // 3. Mostrar confirmación en pantalla
    isSuccess.value = true
    feedbackMessage.value = `El cliente ${clientName.value} ha sido registrado exitosamente.`
    showWelcomeMessage.value = true
    
    // Limpiar el campo y validación
    clientName.value = ''
    form.value.resetValidation()

    // Opcional: Ocultar el feedback después de un tiempo
    setTimeout(() => {
        feedbackMessage.value = ''
    }, 5000)
}
</script>
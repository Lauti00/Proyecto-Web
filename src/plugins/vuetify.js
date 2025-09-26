import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css' // Iconos

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light', // Tema claro por defecto
    themes: {
      light: {
        colors: {
          primary: '#1976D2', // Azul estándar de Material
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
        },
      },
    },
  },
  
})

export default vuetify
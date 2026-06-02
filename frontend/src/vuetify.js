import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#ff1a4a',
          secondary: '#00d9ff',
          error: '#ff4d4f',
          warning: '#ffb800',
          info: '#1890ff',
          success: '#52c41a',
          background: '#0a0e27',
          surface: '#141414',
          'surface-variant': '#1a1a1a',
          'on-background': '#f5f5f5',
          'on-surface': '#e0e0e0'
        }
      },
      light: {
        colors: {
          primary: '#ff1a4a',
          secondary: '#00d9ff',
          error: '#ff4d4f',
          warning: '#ffb800',
          info: '#1890ff',
          success: '#52c41a',
          background: '#ffffff',
          surface: '#f5f5f5',
          'surface-variant': '#eeeeee',
          'on-background': '#000000',
          'on-surface': '#333333'
        }
      }
    }
  }
})

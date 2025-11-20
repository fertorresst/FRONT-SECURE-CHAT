import colors from 'vuetify/es5/util/colors'
import fs from 'fs'
import path from 'path'

export default {
  mode: 'universal',
  
  /*
  ** Server configuration for HTTPS
  */
  server: {
    https: {
      key: fs.readFileSync(path.resolve(__dirname, '../BACK-SECURE-CHAT/certs/server.key')),
      cert: fs.readFileSync(path.resolve(__dirname, '../BACK-SECURE-CHAT/certs/server.crt'))
    },
    host: '0.0.0.0',
    port: 3000
  },
  
  /*
  ** Headers of the page
  */
  head: {
    titleTemplate: '%s - Chat Seguro',
    title: 'Chat Seguro SSL/TLS',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Chat seguro com criptografia SSL/TLS e Autoridade Certificadora própria' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap' }
    ]
  },
  /*
  ** Customize the progress-bar color
  */
  loading: { color: '#fff' },
  /*
  ** Global CSS
  */
  css: [
    '~/assets/main.css'
  ],
  /*
  ** Plugins to load before mounting the App
  */
  plugins: [
    '~/plugins/axios.js',
    '~/plugins/socket.js'
  ],
  /*
  ** Nuxt.js dev-modules
  */
  buildModules: [
    // Doc: https://github.com/nuxt-community/eslint-module
    '@nuxtjs/eslint-module',
    '@nuxtjs/vuetify'
  ],
  /*
  ** Nuxt.js modules
  */
  modules: [
    // Doc: https://axios.nuxtjs.org/usage
    '@nuxtjs/axios'
  ],
  /*
  ** Axios module configuration
  ** See https://axios.nuxtjs.org/options
  */
  axios: {
    baseURL: 'https://localhost:3001/api',
    https: true
  },
  /*
  ** vuetify module configuration
  ** https://github.com/nuxt-community/vuetify-module
  */
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    theme: {
      dark: false,
      themes: {
        light: {
          primary: '#667eea',      // Roxo gradiente
          secondary: '#764ba2',     // Roxo escuro
          accent: '#f093fb',        // Rosa claro
          error: '#ff6b6b',         // Vermelho suave
          info: '#4ecdc4',          // Turquesa
          success: '#25D366',       // Verde WhatsApp
          warning: '#ffd93d',       // Amarelo
          background: '#f5f5f5',    // Cinza claro
          messageSent: '#DCF8C6',   // Verde claro WhatsApp (mensagens enviadas)
          messageReceived: '#FFFFFF' // Branco (mensagens recebidas)
        },
        dark: {
          primary: '#667eea',
          secondary: '#764ba2',
          accent: '#f093fb',
          error: '#ff6b6b',
          info: '#4ecdc4',
          success: '#25D366',
          warning: '#ffd93d',
          messageSent: '#056162',
          messageReceived: '#262D31'
        }
      }
    }
  },
  /*
  ** Build configuration
  */
  build: {
    /*
    ** You can extend webpack config here
    */
    postcss: {
      plugins: {
        'postcss-import': {}
      },
      preset: {
        autoprefixer: {
          grid: true
        }
      }
    },
    extend (config, ctx) {
    }
  }
}

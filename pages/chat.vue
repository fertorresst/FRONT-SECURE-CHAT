<template>
  <v-app style="overflow: hidden;">
    <v-container fluid class="pa-0 fill-height">
      <!-- Header Gradiente -->
      <v-app-bar
        app
        elevate-on-scroll
        color="transparent"
        style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"
      >
        <v-avatar color="success" size="45" class="mr-3">
          <v-icon color="white" size="28">
            mdi-shield-lock
          </v-icon>
        </v-avatar>

        <v-toolbar-title class="white--text font-weight-bold">
          <div class="text-h6">
            Chat Seguro SSL/TLS
          </div>
          <div class="text-caption" style="opacity: 0.9;">
            Criptografia de ponta a ponta
          </div>
        </v-toolbar-title>

        <v-spacer />

        <!-- Usuário -->
        <v-chip
          color="white"
          class="mr-2 font-weight-medium"
          label
        >
          <v-icon left color="primary">
            mdi-account-circle
          </v-icon>
          {{ currentUser.username }}
        </v-chip>

        <!-- Estado da Conexão -->
        <v-chip
          :color="connected ? 'success' : 'error'"
          dark
          class="mr-2"
          @click="toggleDebug"
        >
          <v-icon left small>
            {{ connected ? 'mdi-wifi' : 'mdi-wifi-off' }}
          </v-icon>
          {{ connected ? 'Conectado' : 'Desconectado' }}
        </v-chip>

        <!-- Botão Reconectar -->
        <v-tooltip bottom>
          <template #activator="{ on, attrs }">
            <v-btn
              icon
              color="white"
              v-bind="attrs"
              v-on="on"
              @click="forceConnect"
            >
              <v-icon>mdi-refresh</v-icon>
            </v-btn>
          </template>
          <span>Reconectar ao servidor</span>
        </v-tooltip>

        <!-- Botão Sair -->
        <v-btn
          icon
          color="white"
          @click="logout"
        >
          <v-icon>mdi-logout</v-icon>
        </v-btn>
      </v-app-bar>

      <!-- Área do Chat -->
      <v-main class="chat-background pa-0 ma-0">
        <v-container class="pa-0">
          <v-row
            align="center"
            justify="center"
          >
            <v-col cols="12">
              <!-- Alerta de Desconexão -->
              <v-alert
                v-if="!connected"
                type="error"
                prominent
                border="left"
                class="ma-4 elevated-card"
                dismissible
              >
                <v-row align="center">
                  <v-col class="grow">
                    <div class="text-h6 mb-2">
                      ⚠️ Não conectado ao servidor
                    </div>
                    <div class="text-body-2">
                      <strong>Possíveis causas:</strong>
                      <ul class="mt-2">
                        <li>O backend não está em execução em <code>https://localhost:3001</code></li>
                        <li>Problema com o certificado SSL/TLS</li>
                        <li>Firewall bloqueando a conexão</li>
                      </ul>
                      <div class="mt-3">
                        <v-btn
                          color="white"
                          outlined
                          small
                          @click="forceConnect"
                        >
                          <v-icon left small>
                            mdi-refresh
                          </v-icon>
                          Tentar Novamente
                        </v-btn>
                        <v-btn
                          color="white"
                          outlined
                          small
                          class="ml-2"
                          @click="toggleDebug"
                        >
                          <v-icon left small>
                            mdi-bug
                          </v-icon>
                          Ver Debug no Console
                        </v-btn>
                      </div>
                    </div>
                  </v-col>
                </v-row>
              </v-alert>

              <!-- Área de Mensagens -->
              <div
                ref="messagesContainer"
                class="messages-container my-4"
                style="height: calc(100vh - 200px); overflow-y: auto; overflow-x: hidden;"
              >
                <!-- Mensagem de Boas-Vindas -->
                <div v-if="(mensajes.length === 0 || mensajes[0].user === 'system') && connected" class="text-center my-4">
                  <v-card
                    class="mx-auto glass-card elevated-card rounded-xl"
                    max-width="500"
                  >
                    <v-card-text>
                      <v-icon size="80" color="primary" class="mb-4">
                        mdi-chat-processing-outline
                      </v-icon>
                      <div class="text-h5 primary--text mb-3 font-weight-bold">
                        Bem-vindo ao Chat Seguro! 🔐
                      </div>
                      <v-divider class="mb-3" />
                      <div class="text-body-1 mb-3">
                        Para conversar com outros usuários:
                      </div>
                      <v-stepper vertical flat class="elevation-0">
                        <v-stepper-step step="1" complete color="primary">
                          Abra outra janela em modo anônimo (Ctrl+Shift+N)
                        </v-stepper-step>
                        <v-stepper-step step="2" complete color="primary">
                          Crie outro usuário com nome diferente
                        </v-stepper-step>
                        <v-stepper-step step="3" complete color="primary">
                          Faça login com ambos os usuários
                        </v-stepper-step>
                        <v-stepper-step step="4" complete color="primary">
                          Envie mensagens entre as janelas! 🎉
                        </v-stepper-step>
                      </v-stepper>
                    </v-card-text>
                  </v-card>
                </div>

                <!-- Mensajes -->
                <transition-group class="my-5" name="message-list" tag="div">
                  <div
                    v-for="(m, i) in mensajes.slice(1)"
                    :key="'msg-' + i"
                    class="message-wrapper mb-2"
                    :class="isOwnMessage(m) ? 'text-right' : 'text-left'"
                  >
                    <div
                      class="d-inline-block message-bubble"
                      :class="isOwnMessage(m) ? 'message-sent' : 'message-received'"
                      style="max-width: 65%; min-width: 150px;"
                    >
                      <!-- Nome do Usuário (só em mensagens recebidas) -->
                      <div
                        v-if="!isOwnMessage(m)"
                        class="text-caption font-weight-bold mb-1"
                        :style="{ color: getUserColor(m.user) }"
                      >
                        {{ displayUser(m) }}
                      </div>

                      <!-- Texto da Mensagem -->
                      <div
                        class="message-text text-body-1"
                        :class="isOwnMessage(m) ? 'white--text' : 'black--text'"
                      >
                        {{ displayText(m) }}
                      </div>

                      <!-- Timestamp e Check -->
                      <div class="text-right mt-1" style="font-size: 11px; opacity: 0.7;">
                        <span :class="isOwnMessage(m) ? 'white--text' : 'grey--text'">
                          {{ formatTime(m.timestamp) }}
                        </span>
                        <v-icon
                          v-if="isOwnMessage(m)"
                          x-small
                          color="white"
                          class="ml-1"
                        >
                          mdi-check-all
                        </v-icon>
                      </div>
                    </div>
                  </div>
                </transition-group>
              </div>

              <!-- Input de Mensagem -->
              <v-footer
                app
                color="white"
                elevation="8"
                class="px-4 py-3"
              >
                <v-form
                  ref="messageForm"
                  style="width: 100%;"
                  @submit.prevent="send"
                >
                  <v-row align="center" no-gutters>
                    <v-col>
                      <v-text-field
                        v-model="texto"
                        label="Digite uma mensagem..."
                        placeholder="Olá! Como vai?"
                        outlined
                        rounded
                        dense
                        hide-details
                        :disabled="!connected"
                        @keyup.enter="send"
                      />
                    </v-col>
                    <v-col cols="auto" class="ml-2">
                      <v-btn
                        fab
                        color="primary"
                        :disabled="!texto.trim() || !connected"
                        elevation="4"
                        @click="send"
                      >
                        <v-icon large color="white">
                          mdi-send
                        </v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-form>
              </v-footer>
            </v-col>
          </v-row>
        </v-container>
      </v-main>

      <!-- Snackbar para Notificações -->
      <v-snackbar
        v-model="snackbar"
        :color="snackbarColor"
        timeout="1500"
        top
        right
      >
        <v-icon left color="white">
          {{ snackbarIcon }}
        </v-icon>
        {{ snackbarText }}
        <template #action="{ attrs }">
          <v-btn
            text
            color="white"
            v-bind="attrs"
            @click="snackbar = false"
          >
            Fechar
          </v-btn>
        </template>
      </v-snackbar>
    </v-container>
  </v-app>
</template>

<script>
export default {
  middleware: 'auth',

  data () {
    return {
      texto: '',
      mensajes: [],
      connected: false,
      snackbar: false,
      snackbarText: '',
      snackbarColor: 'success',
      snackbarIcon: 'mdi-check-circle',
      userColors: {},
      reconnectionInterval: null
    }
  },

  computed: {
    currentUser () {
      return this.$store.state.user || 'Usuário'
    }
  },

  beforeDestroy () {
    // Limpiar el intervalo de reconexión
    if (this.reconnectionInterval) {
      clearInterval(this.reconnectionInterval)
    }
    if (this.$socket && this.$socket.connected) {
      this.$socket.disconnect()
    }
  },

  mounted () {
    const token = localStorage.getItem('token')
    if (!token) {
      return this.$router.push('/')
    }

    this.forceConnect()

    // Pequeno delay para evitar problemas de conexão inicial
    setTimeout(() => {
      this.connectSocket(token)
      // Iniciar verificación periódica de reconexión cada 10 segundos
      this.startAutoReconnection(token)
    }, 500)
  },

  methods: {
    connectSocket (token) {
      // Remover listeners anteriores para evitar duplicação
      this.$socket.off('connect')
      this.$socket.off('disconnect')
      this.$socket.off('connect_error')
      this.$socket.off('mensaje')
      this.$socket.offAny()

      // Configurar autenticação
      this.$socket.auth = { token }

      // Conectar
      this.$socket.connect()

      // Eventos de conexão
      this.$socket.on('connect', () => {
        this.connected = true
        this.showNotification('Conectado ao servidor seguro', 'success', 'mdi-wifi')
      })

      this.$socket.on('disconnect', (reason) => {
        this.connected = false
        this.showNotification('Desconectado do servidor', 'warning', 'mdi-wifi-off')

        // Tentar reconectar automaticamente após 3 segundos
        if (reason !== 'io client disconnect') {
          setTimeout(() => {
            if (!this.connected) {
              this.forceConnect()
            }
          }, 3000)
        }
      })

      this.$socket.on('connect_error', (err) => {
        this.connected = false
        if (err.message === 'invalid token' || err.message === 'no token') {
          this.showNotification('Sessão inválida. Redirecionando...', 'error', 'mdi-alert-circle')
          setTimeout(() => {
            this.$router.push('/')
          }, 2000)
        } else {
          this.showNotification('Erro de conexão: ' + err.message, 'error', 'mdi-alert-circle')
        }
      })

      // Receber mensagens
      this.$socket.on('mensaje', (m) => {
        try {
          const mensaje = typeof m === 'string' ? JSON.parse(m) : m
          this.mensajes.push({
            ...mensaje,
            timestamp: mensaje.timestamp || new Date().toISOString()
          })
        } catch {
          this.mensajes.push({
            user: 'system',
            text: String(m),
            timestamp: new Date().toISOString()
          })
        }
        this.$nextTick(() => {
          this.scrollToBottom()
        })
      })
    },

    send () {
      if (!this.texto.trim()) {
        return
      }

      if (!this.connected) {
        this.showNotification('Você não está conectado ao servidor', 'warning', 'mdi-wifi-off')
        return
      }

      // Emitir mensagem ao servidor
      this.$socket.emit('mensaje', this.texto)
      this.texto = ''
    },

    displayUser (m) {
      return m.user || 'system'
    },

    displayText (m) {
      return m.text || JSON.stringify(m)
    },

    isOwnMessage (m) {
      // Comparar con el usuario del store
      const myUser = this.$store.state.user.username || this.currentUser.username
      return m.user === myUser
    },

    getUserColor (username) {
      if (!this.userColors[username]) {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#4ecdc4', '#ff6b6b', '#ffd93d', '#25D366']
        this.userColors[username] = colors[Object.keys(this.userColors).length % colors.length]
      }
      return this.userColors[username]
    },

    formatTime (timestamp) {
      if (!timestamp) {
        return ''
      }
      const date = new Date(timestamp)
      return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    },

    scrollToBottom () {
      const container = this.$refs.messagesContainer
      if (container) {
        setTimeout(() => {
          container.scrollTop = container.scrollHeight
        }, 100)
      }
    },

    showNotification (text, color = 'info', icon = 'mdi-information') {
      this.snackbarText = text
      this.snackbarColor = color
      this.snackbarIcon = icon
      this.snackbar = true
    },

    forceConnect () {
      if (this.$socket.connected) {
        this.$socket.disconnect()
      }
      const token = localStorage.getItem('token')
      setTimeout(() => {
        this.connectSocket(token)
      }, 500)
      this.showNotification('Tentando reconectar...', 'info', 'mdi-refresh')
    },

    startAutoReconnection (token) {
      // Verificar conexión cada 10 segundos
      this.reconnectionInterval = setInterval(() => {
        if (!this.connected && !this.$socket.connected) {
          // Remover listeners antiguos
          this.$socket.off('connect')
          this.$socket.off('disconnect')
          this.$socket.off('connect_error')
          this.$socket.off('mensaje')
          this.$socket.offAny()

          // Intentar reconectar
          this.connectSocket(token)
        }
      }, 10000) // Cada 10 segundos
    },

    toggleDebug () {
      // eslint-disable-next-line no-console
      console.log('=== 🐛 DEBUG INFO ===')
      // eslint-disable-next-line no-console
      console.log('Socket conectado:', this.$socket.connected)
      // eslint-disable-next-line no-console
      console.log('Socket ID:', this.$socket.id)
      // eslint-disable-next-line no-console
      console.log('Token:', localStorage.getItem('token'))
      // eslint-disable-next-line no-console
      console.log('Usuário:', this.currentUser)
      // eslint-disable-next-line no-console
      console.log('Estado conectado:', this.connected)
      // eslint-disable-next-line no-console
      console.log('Total de mensagens:', this.mensajes.length)
      // eslint-disable-next-line no-console
      console.log('==================')
    },

    logout () {
      this.$store.commit('clearAuth')
      if (this.$socket && this.$socket.connected) {
        this.$socket.disconnect()
      }
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.messages-container {
  scroll-behavior: smooth;
  display: flex;
  flex-direction: column;
}

/* Mensagem Enviada (direita, verde) */
.message-sent {
  background: linear-gradient(135deg, #25D366 0%, #20bd5a 100%);
  border-radius: 18px 18px 4px 18px;
  padding: 10px 14px;
  box-shadow: 0 2px 8px rgba(37, 211, 102, 0.3);
}

/* Mensagem Recebida (esquerda, branca) */
.message-received {
  background: white;
  border-radius: 18px 18px 18px 4px;
  padding: 10px 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.message-text {
  word-wrap: break-word;
  line-height: 1.4;
}

/* Animações de mensagens */
.message-list-enter-active {
  animation: messageSlideIn 0.3s ease-out;
}

@keyframes messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Fundo do chat estilo WhatsApp */
.chat-background {
  background-color: #e5ddd5;
  height: 100%;
}
</style>

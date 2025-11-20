<template>
  <v-app style="height: 100vh; overflow: hidden;">
    <v-container fluid fill-height class="pa-0" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); max-height: 100vh; overflow-y: auto;">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="5" lg="4">
          <v-card elevation="24" class="mx-auto glass-card" shaped style="border-radius: 24px;">
            <!-- Header com Gradiente -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 24px; border-radius: 24px 24px 0 0;">
              <div class="text-center">
                <v-avatar color="white" size="80" class="mb-3">
                  <v-icon size="50" color="primary">
                    mdi-shield-lock-outline
                  </v-icon>
                </v-avatar>
                <h1 class="text-h4 white--text font-weight-bold mb-2">
                  Chat Seguro
                </h1>
                <p class="text-subtitle-1 white--text" style="opacity: 0.95;">
                  Criptografia SSL/TLS de Ponta a Ponta
                </p>
              </div>
            </div>

            <v-card-text class="pt-8 px-6 pb-6">
              <v-form ref="form" v-model="valid" @submit.prevent="login">
                <v-text-field
                  v-model="username"
                  label="Usuário"
                  prepend-inner-icon="mdi-account-circle"
                  :rules="[rules.required]"
                  outlined
                  rounded
                  color="primary"
                  class="mb-2"
                />

                <v-text-field
                  v-model="password"
                  label="Senha"
                  prepend-inner-icon="mdi-lock"
                  :type="showPassword ? 'text' : 'password'"
                  :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[rules.required]"
                  outlined
                  rounded
                  color="primary"
                  class="mb-2"
                  @click:append="showPassword = !showPassword"
                />

                <v-alert
                  v-if="error"
                  type="error"
                  dense
                  dismissible
                  rounded
                  @input="error = ''"
                >
                  {{ error }}
                </v-alert>

                <v-alert
                  v-if="success"
                  type="success"
                  dense
                  dismissible
                  rounded
                >
                  {{ success }}
                </v-alert>

                <v-btn
                  color="primary"
                  block
                  x-large
                  rounded
                  :loading="loading"
                  :disabled="!valid || loading"
                  type="submit"
                  elevation="4"
                  class="mt-4 font-weight-bold"
                  style="text-transform: none; letter-spacing: 0.5px;"
                >
                  <v-icon left>
                    mdi-login-variant
                  </v-icon>
                  Entrar
                </v-btn>
              </v-form>
            </v-card-text>

            <v-divider />

            <v-card-actions class="justify-center py-4">
              <span class="text-body-2 mr-2">Não tem uma conta?</span>
              <v-btn
                text
                color="primary"
                to="/register"
                class="font-weight-bold"
                style="text-transform: none;"
              >
                Criar Conta
              </v-btn>
            </v-card-actions>
          </v-card>

          <!-- Info de Segurança -->
          <v-card class="mt-4 glass-card" outlined style="border-radius: 16px;">
            <v-card-text class="text-center py-3">
              <v-icon color="success" left>
                mdi-shield-check
              </v-icon>
              <span class="text-caption font-weight-medium">
                Conexão segura com certificado SSL/TLS próprio
              </span>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-app>
</template>

<script>
export default {
  layout: 'default',
  data () {
    return {
      username: '',
      password: '',
      error: '',
      success: '',
      valid: false,
      loading: false,
      showPassword: false,
      rules: {
        required: value => !!value || 'Campo obrigatório'
      }
    }
  },
  mounted () {
    // Se já estiver autenticado, redirecionar para o chat
    if (this.$store.state.token) {
      this.$router.push('/chat')
    }
    // Verificar se vem de registro bem-sucedido
    if (this.$route.query.registered) {
      this.success = 'Registro bem-sucedido! Agora você pode fazer login.'
    }
  },
  methods: {
    async login () {
      if (!this.$refs.form.validate()) {
        return
      }

      this.loading = true
      this.error = ''

      try {
        const response = await this.$axios.post('/login', {
          username: this.username,
          password: this.password
        })

        const { token, user } = response.data

        // Salvar no store e localStorage
        this.$store.commit('setAuth', { token, user })

        // Conectar socket com token
        this.$socketConnect(token)

        // Redirecionar para o chat
        this.$router.push('/chat')
      } catch (err) {
        this.error = err.response?.data?.error || err.response?.data?.message || 'Erro ao fazer login. Verifique suas credenciais.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.v-card {
  overflow: hidden;
}

.glass-card {
  background: rgba(255, 255, 255, 0.98) !important;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
</style>

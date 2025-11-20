<template>
  <v-app style="height: 100vh; overflow: hidden;">
    <v-container fluid fill-height class="pa-0" style="background: linear-gradient(135deg, #764ba2 0%, #667eea 100%); max-height: 100vh; overflow-y: auto;">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="5" lg="4">
          <v-card elevation="24" class="mx-auto glass-card" shaped style="border-radius: 24px;">
            <!-- Header com Gradiente -->
            <div style="background: linear-gradient(135deg, #764ba2 0%, #667eea 100%); padding: 40px 24px; border-radius: 24px 24px 0 0;">
              <div class="text-center">
                <v-avatar color="white" size="80" class="mb-3">
                  <v-icon size="50" color="secondary">
                    mdi-account-plus-outline
                  </v-icon>
                </v-avatar>
                <h1 class="text-h4 white--text font-weight-bold mb-2">
                  Criar Conta
                </h1>
                <p class="text-subtitle-1 white--text" style="opacity: 0.95;">
                  Junte-se ao Chat Seguro
                </p>
              </div>
            </div>

            <v-card-text class="pt-8 px-6 pb-6">
              <v-form ref="form" v-model="valid" @submit.prevent="register">
                <v-text-field
                  v-model="username"
                  label="Usuário"
                  prepend-inner-icon="mdi-account-circle"
                  :rules="[rules.required, rules.minLength]"
                  outlined
                  rounded
                  color="secondary"
                  hint="Mínimo 3 caracteres"
                  persistent-hint
                  class="mb-3"
                />

                <v-text-field
                  v-model="password"
                  label="Senha"
                  prepend-inner-icon="mdi-lock"
                  :type="showPassword ? 'text' : 'password'"
                  :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[rules.required, rules.minPasswordLength]"
                  outlined
                  rounded
                  color="secondary"
                  hint="Mínimo 6 caracteres"
                  persistent-hint
                  class="mb-3"
                  @click:append="showPassword = !showPassword"
                />

                <v-text-field
                  v-model="confirmPassword"
                  label="Confirmar Senha"
                  prepend-inner-icon="mdi-lock-check"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  :append-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                  :rules="[rules.required, rules.passwordMatch]"
                  outlined
                  rounded
                  color="secondary"
                  class="mb-2"
                  @click:append="showConfirmPassword = !showConfirmPassword"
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

                <v-btn
                  color="secondary"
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
                    mdi-account-plus
                  </v-icon>
                  Registrar
                </v-btn>
              </v-form>
            </v-card-text>

            <v-divider />

            <v-card-actions class="justify-center py-4">
              <span class="text-body-2 mr-2">Já tem uma conta?</span>
              <v-btn
                text
                color="primary"
                to="/"
                class="font-weight-bold"
                style="text-transform: none;"
              >
                Fazer Login
              </v-btn>
            </v-card-actions>
          </v-card>

          <!-- Info Adicional -->
          <v-card class="mt-4 glass-card" outlined style="border-radius: 16px;">
            <v-card-text class="text-center py-3">
              <v-icon color="info" left size="20">
                mdi-information
              </v-icon>
              <span class="text-caption font-weight-medium">
                Sua senha será criptografada com SSL/TLS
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
      confirmPassword: '',
      error: '',
      valid: false,
      loading: false,
      showPassword: false,
      showConfirmPassword: false,
      rules: {
        required: value => !!value || 'Campo obrigatório',
        minLength: value => (value && value.length >= 3) || 'Mínimo 3 caracteres',
        minPasswordLength: value => (value && value.length >= 6) || 'Mínimo 6 caracteres',
        passwordMatch: value => value === this.password || 'As senhas não coincidem'
      }
    }
  },
  methods: {
    async register () {
      if (!this.$refs.form.validate()) {
        return
      }

      this.loading = true
      this.error = ''

      try {
        await this.$axios.post('/register', {
          username: this.username,
          password: this.password
        })

        // Redirecionar para login com mensagem de sucesso
        this.$router.push('/?registered=true')
      } catch (err) {
        this.error = err.response?.data?.error || err.response?.data?.message || 'Erro ao registrar usuário. O usuário pode já existir.'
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

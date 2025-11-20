<template>
  <v-dialog v-model="dialog" max-width="600">
    <template #activator="{ on, attrs }">
      <v-btn
        color="white"
        icon
        v-bind="attrs"
        v-on="on"
      >
        <v-icon>mdi-help-circle</v-icon>
      </v-btn>
    </template>

    <v-card shaped style="border-radius: 16px;">
      <v-card-title class="text-h5 white--text" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <v-icon left color="white">
          mdi-information
        </v-icon>
        Como usar o chat?
      </v-card-title>

      <v-card-text class="pt-4">
        <v-alert type="info" outlined prominent>
          <strong>Para ver o chat funcionando entre múltiplos usuários:</strong>
        </v-alert>

        <v-timeline dense class="mt-4">
          <v-timeline-item color="primary" small>
            <strong>Passo 1:</strong> Abra uma janela em modo anônimo ou em outro navegador
          </v-timeline-item>

          <v-timeline-item color="primary" small>
            <strong>Passo 2:</strong> Crie um segundo usuário com nome diferente
          </v-timeline-item>

          <v-timeline-item color="primary" small>
            <strong>Passo 3:</strong> Faça login com ambos os usuários em janelas diferentes
          </v-timeline-item>

          <v-timeline-item color="success" small>
            <strong>Passo 4:</strong> Envie mensagens entre as janelas! 🎉
          </v-timeline-item>
        </v-timeline>

        <v-divider class="my-4" />

        <v-alert type="success" dense outlined>
          <div class="text-subtitle-2 mb-2">
            <v-icon left small color="success">
              mdi-check-circle
            </v-icon>
            Estado da Conexão
          </div>
          <ul class="text-body-2">
            <li>Verde "Conectado" = Tudo funciona corretamente</li>
            <li>Vermelho "Desconectado" = Verifique se o backend está rodando</li>
          </ul>
        </v-alert>

        <v-alert type="warning" dense outlined>
          <div class="text-subtitle-2 mb-2">
            <v-icon left small color="warning">
              mdi-alert
            </v-icon>
            Solução de Problemas
          </div>
          <ul class="text-body-2">
            <li>Se não receber mensagens, abra o console do navegador (F12)</li>
            <li>Verifique se o backend está em <code>https://localhost:3001</code></li>
            <li>Certifique-se de ter usuários diferentes em cada janela</li>
            <li>Recarregue a página se houver problemas de conexão</li>
          </ul>
        </v-alert>
      </v-card-text>

      <v-divider />

      <v-card-actions>
        <v-spacer />
        <v-btn color="primary" rounded @click="dialog = false">
          Entendi
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: 'HelpDialog',
  data () {
    return {
      dialog: false
    }
  }
}
</script>

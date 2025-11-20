export default function ({ $axios, redirect, store }) {
  $axios.onRequest((config) => {
    // Agregar token a todas las requests si existe
    const token = store.state.token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  $axios.onError((error) => {
    const code = parseInt(error.response && error.response.status)
    if (code === 401) {
      // Token inválido o expirado
      store.commit('clearAuth')
      redirect('/')
    }
  })
}

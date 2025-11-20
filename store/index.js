export const state = () => ({
  token: null,
  user: null
})

export const mutations = {
  setAuth (state, { token, user }) {
    state.token = token
    state.user = user
    if (process.client) {
      localStorage.setItem('token', token)
    }
  },
  clearAuth (state) {
    state.token = null
    state.user = null
    if (process.client) {
      localStorage.removeItem('token')
    }
  }
}

export default function ({ store, redirect, route }) {
  // Si no hay token, redirigir al login
  if (!store.state.token && route.path !== '/' && route.path !== '/register') {
    return redirect('/')
  }

  // Si ya está autenticado y está en login o register, redirigir al chat
  if (store.state.token && (route.path === '/' || route.path === '/register')) {
    return redirect('/chat')
  }
}

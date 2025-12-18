/**
 * Authentication middleware
 * Protects routes that require authentication
 */
export default defineNuxtRouteMiddleware((to) => {
  // Example: Check if user is authenticated
  const isAuthenticated = false // Replace with actual auth check

  if (!isAuthenticated && to.path === '/dashboard') {
    return navigateTo('/')
  }
})

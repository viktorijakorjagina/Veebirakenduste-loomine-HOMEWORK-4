// Save the token in the browser after login or signup
export function saveToken(token) {
  localStorage.setItem('token', token)
}

// Get the token from the browser
export function getToken() {
  return localStorage.getItem('token')
}

// Remove the token (used for logout)
export function removeToken() {
  localStorage.removeItem('token')
}

// true if the user has a token (is logged in)
export function isLoggedIn() {
  return !!getToken()
}

// Like fetch(), but it also sends the token to the server
// Use it for requests that need a logged in user
export async function authFetch(url, options = {}) {
  const token = getToken()
  return fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  })
}
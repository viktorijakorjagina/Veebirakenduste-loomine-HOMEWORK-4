<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { API_URL } from '../config'

const router = useRouter()

// These variables are connected to the input fields
const email = ref('')
const password = ref('')
// Text of the error that we show to the user
const errorMessage = ref('')

// This function runs when the user presses "Signup"
async function signup() {
  errorMessage.value = ''

  try {
    // Send the email and the password to the server
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email: email.value, password: password.value })
    })
    const data = await response.json()

    // If the server answered with an error
    if (!response.ok) {
      errorMessage.value = data.error
      return
    }

    // If signup is successful, the browser stores the JWT cookie and redirects to the home page
    router.push('/')
  } catch (error) {
    errorMessage.value = 'Cannot connect to the server'
  }
}
</script>

<template>
  <form class="card" @submit.prevent="signup">
    <div class="row">
      <label for="email">Email</label>
      <input id="email" type="email" v-model="email" placeholder="Email" required>
    </div>

    <div class="row">
      <label for="password">Password</label>
      <input id="password" type="password" v-model="password" placeholder="Password" required>
    </div>

    <div class="buttons">
      <button type="submit" class="btn">Signup</button>
    </div>

    <!-- The error is shown only if there is an error -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </form>
</template>

<style scoped>
.buttons {
  text-align: center;
}
</style>
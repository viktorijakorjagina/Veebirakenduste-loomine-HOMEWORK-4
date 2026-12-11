<template>
  <div class="login">
    <form class="card" @submit.prevent="login">
      <div class="row">
        <label for="email">Email</label>
        <input id="email" type="email" v-model="email" required/>
      </div>

      <div class="row">
        <label for="password">Password</label>
        <input id="password" type="password" v-model="password" required/>
      </div>

      <div class="buttons">
        <button type="submit" class="btn">Login</button>
        <span>Or</span>
        <button type="button" class="btn" @click="goToSignup">
          Signup
        </button>
      </div>

      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    </form>

  </div>
</template>

<script>
import { API_URL} from '../config.js'

export default {
  data() {
    return {
      email: '',
      password: '',
      errorMessage: ''
    }
  },
  
  methods: {
    login() {
      this.errorMessage = ''

      const data = {
        email: this.email,
        password: this.password
      }

      fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data)
      })
        .then(response => {
          if (!response.ok) {
            return response.json().then(data => {
              throw new Error(data.error || 'Login failed')
            })
          }
          return response.json()
        })
        .then(() => {
          this.$router.push('/')
        })
        .catch(error => {
          this.errorMessage = error.message
        })
    },

    goToSignup() {
      this.$router.push('/signup')
    }
  }
}
</script>


<style scoped>
.buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
</style>
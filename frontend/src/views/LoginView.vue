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
    </form>

  </div>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      password: ''
    }
  },
  
  methods: {
    login() {
      alert('Login button clicked!')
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
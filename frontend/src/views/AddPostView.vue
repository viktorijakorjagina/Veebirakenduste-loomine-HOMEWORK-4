<template>
  <form class="card" @submit.prevent="addPost">
    <h1>Add Post</h1>

    <!-- Input field for the post text -->
    <div class="row">
      <label for="body">Body</label>
      <input id="body" type="text" v-model="body" required>
    </div>

    <!-- Button for adding a new post -->
    <div class="buttons">
      <button type="submit" class="btn">Add</button>
    </div>

    <!-- Show an error message if something went wrong -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </form>
</template>

<script>
import { API_URL } from '../config.js'

export default {
  data() {
    return {
      // Text entered by the user
      body: '',

      // Error message, empty by default
      errorMessage: ''
    }
  },

  methods: {
    // This function runs when the user clicks Add
    async addPost() {
      // Remove the previous error message
      this.errorMessage = ''

      try {
        // Send the new post to the backend
        const response = await fetch(`${API_URL}/posts`, {
          method: 'POST',

          // Tell the server that we are sending JSON
          headers: { 'Content-Type': 'application/json' },

          // Send the JWT cookie with the request
          credentials: 'include',

          // Convert the post text into JSON
          body: JSON.stringify({ body: this.body })
        })

        // Read the response from the server
        const data = await response.json()

        // If the server returned an error, show it
        if (!response.ok) {
          this.errorMessage = data.error
          return
        }

        // If the post was added, return to the home page
        this.$router.push('/')

      } catch (error) {
        // Show an error if we cannot connect to the server
        this.errorMessage = 'Cannot connect to the server'
      }
    }
  }
}
</script>

<style scoped>
h1 {
  text-align: center;
}

.buttons {
  text-align: center;
}
</style>
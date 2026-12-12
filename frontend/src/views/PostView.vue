<template>
  <form class="card" @submit.prevent="updatePost">
    <h1>A Post</h1>

    <!-- Input field with the current text of the post -->
    <div class="row">
      <label for="body">Body</label>
      <input id="body" type="text" v-model="body" required>
    </div>

    <!-- Buttons for updating and deleting the post -->
    <div class="buttons">
      <button type="submit" class="btn">Update</button>
      <button type="button" class="btn" @click="deletePost">
        Delete
      </button>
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
      // Text of the selected post
      body: '',

      // Error message, empty by default
      errorMessage: ''
    }
  },

  methods: {
    // Get the selected post from the database
    async fetchPost() {
      try {
        // Get the post ID from the current URL
        const id = this.$route.params.id

        // Send a GET request to the server
        const response = await fetch(`${API_URL}/posts/${id}`, {
          credentials: 'include'
        })

        // Convert the server response from JSON
        const data = await response.json()

        // Check if the request was successful
        if (!response.ok) {
          this.errorMessage = data.error
          return
        }

        // Put the current post text into the input field
        this.body = data.body

      } catch (error) {
        this.errorMessage = 'Cannot connect to the server'
      }
    },

    // Update the selected post
    async updatePost() {
      // Remove the previous error message
      this.errorMessage = ''

      try {
        // Get the ID of the selected post
        const id = this.$route.params.id

        // Send the new text to the server
        const response = await fetch(`${API_URL}/posts/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',

          // Send the updated body as JSON
          body: JSON.stringify({ body: this.body })
        })

        // Read the server response
        const data = await response.json()

        // Show an error if the update failed
        if (!response.ok) {
          this.errorMessage = data.error
          return
        }

        // Return to the home page after updating
        this.$router.push('/')

      } catch (error) {
        this.errorMessage = 'Cannot connect to the server'
      }
    },

    // Delete the selected post
    async deletePost() {
      // Remove the previous error message
      this.errorMessage = ''

      try {
        // Get the ID of the selected post
        const id = this.$route.params.id

        // Send a DELETE request to the server
        const response = await fetch(`${API_URL}/posts/${id}`, {
          method: 'DELETE',
          credentials: 'include'
        })

        // Read the server response
        const data = await response.json()

        // Show an error if the deletion failed
        if (!response.ok) {
          this.errorMessage = data.error
          return
        }

        // Return to the home page after deleting
        this.$router.push('/')

      } catch (error) {
        this.errorMessage = 'Cannot connect to the server'
      }
    }
  },

  // This function runs when the page is opened
  mounted() {
    // Load the selected post into the input field
    this.fetchPost()
  }
}
</script>

<style scoped>
h1 {
  text-align: center;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
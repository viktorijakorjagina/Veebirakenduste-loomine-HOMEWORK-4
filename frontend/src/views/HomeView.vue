<template>
  <div class="home">
    <aside class="sidebar"></aside>

    <div class="feed">
      <button class="btn logout-btn" @click="logout">Logout</button>

      <div class="posts">
        <router-link
          v-for="post in posts"
          :key="post.id"
          :to="'/posts/' + post.id"
          class="post"
        >
          <time>{{ formatDate(post.date) }}</time>
          <p>{{ post.body }}</p>
        </router-link>
      </div>

      <div class="buttons">
        <button class="btn" @click="goToAddPost">Add Post</button>
        <button class="btn" @click="deleteAllPosts">Delete all</button>
      </div>
    </div>

    <aside class="sidebar"></aside>
  </div>
</template>

<script>
import { API_URL } from '../config.js'

export default {
  data() {
    return {
      posts: []
    }
  },

  methods: {
    fetchPosts() {
      fetch(`${API_URL}/posts`, {
        credentials: 'include'
      })
        .then(response => response.json())
        .then(data => {
          this.posts = data
        })
        .catch(error => console.log(error.message))
    },

    goToAddPost() {
      this.$router.push('/add-post')
    },

    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric', 
        month: 'short', 
        day: 'numeric'
      })
    },

    logout() {
      fetch(`${API_URL}/auth/logout`, {
        credentials: 'include',
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('Logout failed')
          }
          this.$router.push('/login')
        })
        .catch(error => console.log(error.message))
    },

    deleteAllPosts() {
      if (confirm('Are you sure you want to delete all posts?')) {
      fetch(`${API_URL}/posts`, {
        method: 'DELETE',
        credentials: 'include'
      })
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to delete posts')
          }
          this.fetchPosts()
        })
        .catch(error => console.log(error.message))
      }
    }
  },

  mounted() {
      this.fetchPosts()
    }
}
</script>


<style scoped>
.home {
  display: flex;
  justify-content: center;
  flex: 1;
  gap: 20px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

.sidebar {
  background-color: var(--block-color);
  flex: 1;
  border-radius: 12px;
}

.feed {
  flex: 2;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.posts {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.post {
  display: block;
  background-color: var(--block-color);
  width: 100%;
  max-width: 380px;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
}

.post time {
  display: block;
  text-align: right;
  font-size: 12px;
  margin-bottom: 10px;
}

.post p {
  margin-bottom: 10px;
}

.buttons {
  display: flex;
  max-width: 380px;
  gap: 10px;
}

@media (max-width: 700px) {
  .sidebar {
    display: none;
  }
}
</style>
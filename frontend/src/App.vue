<script setup>
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <div class="app">
    <!-- Header and footer are outside of <router-view>, so they are on every page -->
    <TheHeader />
    <main>
      <!-- Here Vue shows the current page -->
      <router-view />
    </main>
    <TheFooter />
  </div>
</template>

<style>
/* Colors of the whole app */
:root {
  --main-color: #357abd;
  --block-color: #cfe6f7;
  --page-color: #f3f9fd;
  --card-color: #e4f1fb;
  --text-color: #1f3a52;
  --button-text-color: white;
}

body {
  margin: 0;
  font-family: monospace;
  background-color: var(--page-color);
  color: var(--text-color);
}

/* The app is as tall as the screen, so the footer is at the bottom */
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

/* Shared styles that every page can use */

/* A rounded box for forms */
.card {
  background-color: var(--card-color);
  max-width: 380px;
  margin: 40px auto;
  padding: 25px;
  border-radius: 16px;
}

/* One row of a form: label on the left, input on the right */
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 15px;
}

.row input {
  flex: 1;
  padding: 8px 12px;
  border: none;
  border-radius: 10px;
  font-family: monospace;
}

/* Blue button */
.btn {
  background-color: var(--main-color);
  color: var(--button-text-color);
  border: none;
  border-radius: 16px;
  padding: 8px 20px;
  cursor: pointer;
  font-family: monospace;
}

/* Red error text */
.error {
  color: #c0392b;
}

/* Label styles */
label {
  width: 80px;
  text-align: right;
}
</style>
<template>
  <header class="site-header">
    <nav>
      <router-link to="/">Home</router-link>
      <span> | </span>
      <router-link to="/contacts">Contacts</router-link>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  background-color: var(--block-color);
  padding: 15px 20px;
  text-align: center;
  border-radius: 0 0 12px 12px;
}

nav a {
  color: var(--text-color);
  text-decoration: none;
  font-weight: bold;
}

/* Vue adds this class to the link of the open page */
nav a.router-link-active {
  color: var(--main-color);
  text-decoration: underline;
}
</style>
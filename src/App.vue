<template>
  <nav>
    <RouterLink to="/">Option API</RouterLink>
    <RouterLink to="/composition">Composition API</RouterLink>
  </nav>
  <RouterView />
</template>

<style scoped>
nav {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.4);
}

nav a {
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-family: system-ui;
  transition: color 0.2s;
}

nav a:hover,
nav a.router-link-active {
  color: white;
}
</style>
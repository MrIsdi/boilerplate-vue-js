<script setup>
import { useCounterStore } from './store/counter'
import { useUserStore } from './store/user' // Import the user store
import { capitalizeFirstLetter } from './utils/formatters' // Import utility function

const counter = useCounterStore()
const userStore = useUserStore() // Initialize the user store

// No direct API calls here anymore
</script>

<template>
  <nav style="margin-bottom: 20px;">
    <router-link to="/" style="margin-right: 10px;">Home</router-link>
    <router-link to="/about">About</router-link>
  </nav>

  <router-view></router-view>

  <div style="margin-top: 20px; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
    <h2>Pinia Counter Example</h2>
    <p>Count: {{ counter.count }}</p>
    <p>Double Count: {{ counter.doubleCount }}</p>
    <button @click="counter.increment()">Increment</button>
  </div>

  <div style="margin-top: 20px; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
    <h2>API Usage Example (via Store)</h2>
    <button @click="userStore.fetchUsers()">Fetch Users</button>
    <p v-if="userStore.loading">Loading users...</p>
    <p v-else-if="userStore.error" style="color: red;">Error: {{ userStore.error }}</p>
    <div v-else-if="userStore.users.length">
      <h3>Users:</h3>
      <ul>
        <li v-for="user in userStore.users" :key="user.id">
          {{ capitalizeFirstLetter(user.name) }} ({{ user.email }})
        </li>
      </ul>
    </div>
    <p v-else>No users fetched yet.</p>
  </div>
</template>

<style scoped>
/* You can keep or remove these styles as needed */
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>

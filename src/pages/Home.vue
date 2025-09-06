<template>
  <div>
    <h1>Home Page</h1>
    <p>Welcome to the home page!</p>

    <div style="margin-top: 20px; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
      <h2>Pinia Counter in Home Page</h2>
      <p>Count: {{ counter.count }}</p>
      <p>Double Count: {{ counter.doubleCount }}</p>
      <button @click="counter.increment()">Increment from Home</button>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '../store/counter' // Import the store

const counter = useCounterStore() // Initialize the store
</script>

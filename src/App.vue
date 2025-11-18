<script setup>
// This is a Vue.js component. Vue is a progressive JavaScript framework for building user interfaces.
// This application is built with Vite, a fast build tool that provides a lightning-fast development experience.
// Playwright is used for end-to-end testing of this application. It automates browser interactions.
import { ref } from 'vue'

const username = ref('')
const password = ref('')
const loggedInMessage = ref('')

const login = () => {
  loggedInMessage.value = 'you logged in'
}
</script>

<template>
  <!-- This template defines the structure of the login page. -->
  <!-- Vue.js directives like v-model are used for two-way data binding. -->
  <!-- data-test attributes are used by Playwright for selecting elements in tests. -->
  <div id="app">
    <h1>Login</h1>
    <div>
      <label for="username">Username:</label>
      <input type="text" id="username" v-model="username" data-test="username-input" />
    </div>
    <div>
      <label for="password">Password:</label>
      <input type="password" id="password" v-model="password" data-test="password-input" />
    </div>
    <button @click="login" data-test="login-button">Login</button>
    <p v-if="loggedInMessage" data-test="logged-in-message">{{ loggedInMessage }}</p>
  </div>
</template>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
div {
  margin-bottom: 10px;
}
input {
  margin-left: 10px;
  padding: 5px;
}
button {
  padding: 8px 15px;
  cursor: pointer;
}
</style>
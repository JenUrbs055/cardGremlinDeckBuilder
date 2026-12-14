<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <header>
    <h3 id="corner-title">CardGremlin</h3>
    <p id="curUsername"> Sign in to create decks</p>
    <button id="searchShortcut" disabled>Back to Search</button>
    <button id="deckShortcut" disabled>Decks</button>
    <button id="signIn">Sign In</button>
  </header>
  <div id="body">
    <h1>CardGremlin</h1>
    <p id="description">A Magic: The Gathering Card Search and Deck Builder</p>
    <input type="text" placeholder="start your card search here" id="searchInput"/>
  </div>
</template>

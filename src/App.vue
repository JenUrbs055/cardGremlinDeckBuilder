<template>
  <header>
    <button class="header-btn" @click="reset()"><h3 id="corner-title">CardGremlin</h3></button>
    <p id="curUsername"> Sign in to create decks</p>
    <button id="deckShortcut" disabled>Decks</button>
    <button id="signIn">Sign In</button>
  </header>
  <div id="home" v-if="!searching.valueOf()">
    <h1>CardGremlin</h1>
    <p id="description">A Magic: The Gathering Card Search and Deck Builder</p>
    <input type="text" placeholder="start your card search here by name or keyword" id="searchInputInitial" v-model="tempLookin"/>
    <button id="searchSubmitInitial" @click="search()">Search</button>
  </div>
  <div id="results" v-if="searching.valueOf()">
    <input type="text" placeholder="start your card search here by name or keyword" id="searchInput" v-model="tempLookin"/>
    <v-btn @click="dialog = true" id="filters">
      Apply Filters
    </v-btn>

    <button id="searchSubmit" @click="search()">Search</button>
    <searchResults :txtInput='lookinForDis'/>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue"
import searchResults from "./components/searchResults.vue";
const tempLookin = ref('')
const lookinForDis = ref('');
const searching = ref(false);

function search(){
  searching.value = true;
  lookinForDis.value = tempLookin.value;
}
function reset(){
  searching.value = false;
  console.log('hit that reset')
}
</script>

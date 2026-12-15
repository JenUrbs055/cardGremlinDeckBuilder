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
    <button id="searchSubmit" @click="search()">Search</button>
    <button id="filters" @click="filter()">Apply Filter</button>
    <div class="filterOptions">
      <ul>
          <span>Colors: </span>
          <template v-for="i in colors" :key="i.id">
            <label>
            <input type="checkbox" :id="i.id" name="i.full" :value="i.id" v-model="tempCFilter"/>
            {{ i.full }}
            </label>
          </template>
          <span>Super Types: </span>
            <select id="supSelect" name="supCheck" v-model="tempSupFilter" placeholder="">
              <option value="">Choose an Option</option>
              <template v-for="i in supers" :key="i">
                <option :value="i">{{i}}</option>
              </template>
            </select>
          <span>Sub Types: </span>
            <select id="subSelect" name="subCheck" v-model="tempSubFilter" placeholder="">
              <option value="">Choose an Option</option>
              <template v-for="i in subs" :key="i">
                <option :value="i">{{i}}</option>
              </template>
            </select>
          <label>Mana Cost: 
            <input type="range" v-model.number="tempMana" min="0" max="16" step="1"/>
            {{ tempMana }}
          </label>
      </ul>
    </div>
    <searchResults :txtInput='lookinForDis' :colorIn='colorFilter' :supIn="SuptypeFilter" :subIn="SubtypeFilter" :manaIn="manaFilter"/>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue"
import searchResults from "./components/searchResults.vue";
import data from "./data/outputTypes.json";
import subst from "./data/misc.json";

const supers: string[] = Object.keys(data);
const subs: string[] = subst.subtypes;
const colors = [{'id':"B", "full":'Blue'},{'id':"G", "full":'Green'}, {'id':"R", "full":'Red'}, {'id':"U", "full":'Black'}, {'id':"W", "full":'White'}, {"id":"C", "full":"Colorless"}];
const tempLookin = ref('')
const lookinForDis = ref('');
const searching = ref(false);
const tempCFilter = ref([]);
const colorFilter = ref([]);
const tempSubFilter = ref('');
const tempSupFilter = ref('');
const SuptypeFilter = ref('');
const SubtypeFilter = ref('');
const tempMana = ref(0);
const manaFilter = ref(0);

function search(){
  searching.value = true;
  lookinForDis.value = tempLookin.value;
  colorFilter.value = [];
  SuptypeFilter.value = "";
  SubtypeFilter.value = "";
  manaFilter.value = 0;
}
function filter(){
  colorFilter.value = tempCFilter.value;
  SuptypeFilter.value = tempSupFilter.value;
  SubtypeFilter.value = tempSubFilter.value;
  manaFilter.value = tempMana.value;
}
function reset(){
  searching.value = false;
  console.log('hit that reset')
}
</script>

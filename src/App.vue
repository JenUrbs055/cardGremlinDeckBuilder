<template>
  <header>
    <button class="header-btn" @click="reset()"><h3 id="corner-title">CardGremlin</h3></button>
    <p class="message" v-if="curUser===null"> Sign in to create decks</p>
    <span class="message" v-if="curUser !== null"> Happy Building {{ curUser.displayName }}</span>
    <button id="deckShortcut" v-if="curUser !== null" @click="deckBuilding()">Decks</button>
    <button id="signIn" @click="userSign = true">Sign In</button>
  </header>
  <div id="home" v-if="!searching.valueOf() && !userSign && !deckBrowse">
    <h1>CardGremlin</h1>
    <p id="description">A Magic: The Gathering Card Search and Deck Builder</p>
    <input type="text" placeholder="start your card search here by name or keyword" id="searchInputInitial" v-model="tempLookin"/>
    <button id="searchSubmitInitial" @click="search()">Search</button>
  </div>
  <div class="signWindow" v-if="userSign.valueOf()">
    <div class="box">
      <h2>Sign In with Google</h2>
      <p>Want to save custom decks? Sign in to start!</p>
      <p></p>
      <button @click="withGoogle()">Sign In</button>
      <button @click="curUser = null">Sign Out</button>
      <button @click="userSign = false">Confirm</button>

    </div>
  </div>
  <div class="userHome" v-if="deckBrowse === true">
    <h1>Your Decks</h1>
    <input type="text" v-model='newName' placeholder="Deck Name"/>
    <button @click="createDeck(newName.valueOf())">Create New Deck</button>
    <ul>
    <template v-for="i in colors" :key="i.id">
      <label>
        <input type="checkbox" :id="i.id" name="i.full" :value="i.id" v-model="tempCFilter"/>
        {{ i.full }}
        </label>
      </template>
    </ul>
    <deckLists v-if="curUser" :uid="curUser.uid"/>
  </div>
  <div class="results" v-if="searching.valueOf()">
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
    <searchResults :txtInput='lookinForDis' :uid="curUser?.uid" :colorIn='colorFilter' :supIn="SuptypeFilter" :subIn="SubtypeFilter" :manaIn="manaFilter"/>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue"
import searchResults from "./components/searchResults.vue";
import deckLists from "./components/deckLists.vue";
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
const newName = ref('');

const userSign = ref(false);
let curUser = ref<User | null>(null);
const deckBrowse = ref(false);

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
function deckBuilding(){
  searching.value = false;
  deckBrowse.value = true;
}
function reset(){
  userSign.value = false;
  searching.value = false;
  deckBrowse.value = false;
  console.log('hit that reset');
}


import {
  getAuth,
  type User,
  signInWithPopup, 
  GoogleAuthProvider,
  onAuthStateChanged
} from "firebase/auth";
import {addDoc, getDoc, setDoc, doc, collection} from "firebase/firestore";
import db from "./firebase.ts";

const auth = getAuth()
const provider = new GoogleAuthProvider()

async function createDeck(newName: string) {
  const uid = curUser.value?.uid;
  if(!uid || newName == '' || tempCFilter.value.length == 0) return;

  await addDoc(collection(db, "users",uid, "decks"), {
    name: newName,
    colorIdentity: tempCFilter.value,
    cards: []
  })
}

function withGoogle() {
  signInWithPopup(auth, provider).then(async (result) => {
    curUser.value = result.user;
    let snap = await getDoc(doc(db, "users", result.user.uid));
    if(snap.exists()){
      setDoc(doc(collection(db, "users")), {email: result.user.email, name: result.user.displayName, uid: result.user.uid});
    }
  }).catch((err:any) => {
    console.error("Problem with login process", err);
    return;
  })
  const btn = document.getElementById('deckShortcut') as HTMLButtonElement;
  btn.disabled = false;
}

onAuthStateChanged(auth, (user) => {
  curUser.value = user
})


</script>

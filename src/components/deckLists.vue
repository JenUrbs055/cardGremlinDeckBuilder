<script setup lang="ts">
import {QuerySnapshot, QueryDocumentSnapshot, onSnapshot, collection} from "firebase/firestore";
import db from "../firebase.ts";
import type {Deck} from "../types/AllMTGJSONTypes.ts"
import {ref, watchEffect} from "vue";

const props = defineProps({
    uid: {
        type: String,
        default: ''
    }
})

const userDecks = ref<Deck[]>([]);

watchEffect((onCleanup) => {
    if (!props.uid) return;

    const deckList = collection(db, "users", props.uid, "decks");

    const unsubscribe = onSnapshot(deckList, (qs: QuerySnapshot) =>  {
        userDecks.value = qs.docs.map((qd: QueryDocumentSnapshot) => ({
            id: qd.id,
            ...qd.data()
        } as Deck));
    })
    onCleanup(() => unsubscribe());
});
</script>

<template>
    <ul v-for="i in userDecks" :key="i.name" class="card-item">
        <p> {{i.name }}</p>
        <span>{{ i.colorIdentity }}</span>
        <span> {{ i.commander }}</span>
        <p>{{i.cards.flat().map(card => card.name).join(', ')}}</p>
    </ul>
</template>
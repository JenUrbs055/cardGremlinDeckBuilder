<script setup lang="ts">
import {defineProps, computed} from "vue";
import data from "../data/output.json";
import type {CardAtomic} from "../types/AllMTGJSONTypes.ts"
const cards: CardAtomic[] = data as CardAtomic[];

const props = defineProps({
    txtInput: {
        type: String,
        default: ''
    },
    isFiltered: {
        type: Boolean,
        default: false
    }
})

function search_nofilter(target: string) {
    const loweredtarget = target.toLowerCase();
    return cards.filter((tar) =>
        tar.name.toLowerCase().includes(loweredtarget) ||
        tar.keywords?.some((wey) => wey.toLowerCase().includes(loweredtarget))
    )
}

const searchedCards = computed(() => search_nofilter(props.txtInput));
</script>

<template v-if="searching.value = true">
    <ul v-for="i in searchedCards" :key="i.name" class="card-item">
        <span>  {{i.name }}  </span>
        <span>  {{ i.manaCost }}  </span>
        <p>{{ i.text }}</p>
        <button>Add to Deck</button>
    </ul>
</template>

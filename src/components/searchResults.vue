<script setup lang="ts">
import { computed, ref} from "vue";
import data from "../data/output.json";
import type {CardAtomic} from "../types/AllMTGJSONTypes.ts"
const cards: CardAtomic[] = data as CardAtomic[];

const props = defineProps({
    txtInput: {
        type: String,
        default: ''
    },
    colorIn: {
        type: Array,
        default: []
    },
    supIn: {
        type: String,
        default: ''
    },
    subIn: {
        type: String,
        default: ''
    },
    manaIn: {
        type: Number,
        default: 0
    }
})


function search(target: string) {
    const loweredtarget = target.toLowerCase();
    return cards.filter((tar) =>
        (tar.name.toLowerCase().includes(loweredtarget) ||
        tar.keywords?.some((wey) => wey.toLowerCase().includes(loweredtarget)) 
    ))
}

function search_with_filter (results: CardAtomic[], color: Array<any>, sub: string, sup: string, mana: number){
    const cleanSub = sub.toLowerCase()
    return results.filter((tar) => (
        (tar.colorIdentity.some((ye) => color.includes(ye)) || (tar.colorIdentity.length == 0 && color.includes("C") && tar.type != "Land") || color.length == 0) && 
        (sub == "" || tar.subtypes.some((ew) => ew.toLowerCase().includes(cleanSub))) && 
        (sup == "" || tar.types.some((ey) => ey.toLowerCase().includes(sup))) && (mana == 0 || tar.manaValue == mana)
    ))
}

const searchedCards = computed(() => {
    let baseResults = search(props.txtInput)

    if (props.colorIn.length != 0 || props.subIn != "" || props.supIn != "" || props.manaIn != 0) {
        baseResults = search_with_filter(baseResults, props.colorIn, props.subIn, props.supIn, props.manaIn)
    }

    return baseResults;
});


</script>

<template v-if="searching || filtering">
    <ul v-for="i in searchedCards" :key="i.name" class="card-item">
        <p> {{i.name }}</p>
        <span>{{ i.types[0] }}</span>
        <template v-if="!i.types.includes('Land')">
        <span v-if="i.manaCost?.length != 0">  -{{ i.manaCost }}-  </span>
        <span> {{ i.supertypes[0] }} {{ i.subtypes }}</span>
        </template>
        <p>{{ i.text }}</p>
        <button>Add to Deck</button>
    </ul>
</template>

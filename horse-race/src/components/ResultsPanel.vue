<script setup lang="ts">
import { storeToRefs } from 'pinia'
import RoundTable from './RoundTable.vue'
import { useRaceStore } from '@/stores/race'
import { useHorsesStore } from '@/stores/horses'

const { results, schedule } = storeToRefs(useRaceStore())
const getDistanceOfRound = (roundId: number) =>
  schedule.value.find((round) => round.id === roundId)?.distance

const horsesStore = useHorsesStore()
</script>

<template>
  <section class="panel">
    <h2 class="panel-title results">Results</h2>
    <div class="panel-body">
      <RoundTable
        v-for="result in results"
        :key="result.roundId"
        :title="`Round ${result.roundId} - ${getDistanceOfRound(result.roundId)}m`"
        :horses="horsesStore.getHorsesByIds(result.rankings)"
      />
      <p v-if="!results.length" class="empty">No results yet.</p>
    </div>
  </section>
</template>

<style scoped></style>

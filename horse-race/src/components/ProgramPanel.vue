<script setup lang="ts">
import { useHorsesStore } from '@/stores/horses'
import RoundTable from './RoundTable.vue'
import { storeToRefs } from 'pinia'
import { useRaceStore } from '@/stores/race'

const { schedule, currentRoundIndex, status } = storeToRefs(useRaceStore())
const horsesStore = useHorsesStore()
</script>

<template>
  <section class="panel">
    <h2 class="panel-title program">Program</h2>
    <div class="panel-body">
      <RoundTable
        v-for="(round, index) in schedule"
        :key="round.id"
        :title="`Round ${round.id} - ${round.distance}m`"
        :horses="horsesStore.getHorsesByIds(round.horseIds)"
        :active="index === currentRoundIndex && status !== 'finished'"
      />
      <p v-if="!schedule.length" class="empty">No program yet.</p>
    </div>
  </section>
</template>

<style scoped></style>

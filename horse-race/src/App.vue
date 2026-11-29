<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useHorsesStore } from './stores/horses'
import { useRaceStore } from './stores/race'
import { useRaceLoop } from './composables/useRaceLoop'
import type { RaceStatus } from './types/race'
import { onMounted, watch } from 'vue'
import AppHeader from './components/AppHeader.vue'
import RaceTrack from './components/RaceTrack.vue'
import HorseList from './components/HorseList.vue'
import ResultsPanel from './components/ResultsPanel.vue'
import ProgramPanel from './components/ProgramPanel.vue'

const horsesStore = useHorsesStore()
const raceStore = useRaceStore()

const { status } = storeToRefs(raceStore)

const loop = useRaceLoop(raceStore.updateHorseRacePositions)

watch(status, (value: RaceStatus) => (value === 'running' ? loop.start() : loop.stop()))

onMounted(() => horsesStore.generate())
</script>

<template>
  <AppHeader />
  <main class="layout">
    <HorseList />
    <RaceTrack />
    <ProgramPanel />
    <ResultsPanel />
  </main>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 260px 1fr 220px 220px;
  gap: 12px;
  padding: 12px;
  align-items: flex-start;
}
</style>

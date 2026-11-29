<script setup lang="ts">
import { useHorsesStore } from '@/stores/horses'
import { useRaceStore } from '@/stores/race'
import { storeToRefs } from 'pinia'
import TrackLane from './TrackLane.vue'

const raceStore = useRaceStore()

const { currentRound, positions } = storeToRefs(raceStore)
const horsesStore = useHorsesStore()
</script>

<template>
  <section class="race-track">
    <template v-if="currentRound">
      <template v-for="(horseId, index) in currentRound.horseIds" :key="horseId">
        <TrackLane
          v-if="horsesStore.getHorse(horseId)"
          :lane="index + 1"
          :horse="horsesStore.getHorse(horseId)!"
          :position="positions[horseId] ?? 0"
          :distance="currentRound.distance"
        />
      </template>
      <p class="round-label">Round {{ currentRound.id }} - {{ currentRound.distance }}m</p>
    </template>
    <p v-else class="empty">Generate a program to start.</p>
  </section>
</template>

<style scoped>
.race-track {
  flex: 1;
  background: #ddd;
  border-right: 3px solid #e53935;
  padding: 8px 0;
}
.round-label {
  text-align: center;
  color: #e53935;
  font-weight: 600;
}
.empty {
  text-align: center;
  padding: 40px;
  color: #666;
}
</style>

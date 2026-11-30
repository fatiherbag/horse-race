<script setup lang="ts">
import { useRaceStore } from '@/stores/race'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const raceStore = useRaceStore()
const { status, canGenerate, canStart } = storeToRefs(raceStore)

const isRunning = computed(() => status.value === 'running')
const toggleLabel = computed(() => (isRunning.value ? 'PAUSE' : 'START'))

const onToggle = () => (isRunning.value ? raceStore.pause() : raceStore.start())
</script>

<template>
  <header class="header">
    <h1>Horse Racing</h1>
    <div class="actions">
      <button :disabled="!canGenerate" @click="raceStore.generate()">Generate Program</button>
      <button :disabled="!isRunning && !canStart" @click="onToggle">{{ toggleLabel }}</button>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  background: #e88a86;
}
.header h1 {
  font-size: 18px;
  font-weight: 600;
}
.actions {
  display: flex;
  gap: 8px;
}
button {
  padding: 8px 16px;
  border: 1px solid #aaa;
  border-radius: 4px;
  background: #fff;
  font-weight: 600;
  cursor: pointer;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>

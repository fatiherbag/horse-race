<script setup lang="ts">
import type { Horse } from '@/types/race'
import { computed } from 'vue'

const props = defineProps<{
  lane: number
  horse: Horse
  position: number
  distance: number
}>()

const progress = computed(() => Math.min((props.position / props.distance) * 100, 100))
</script>

<template>
  <div class="lane">
    <span class="lane-number">
      {{ lane }}
    </span>
    <div class="track">
      <div
        class="runner"
        :style="{ left: `${progress}%`, transform: `translateX(-${progress}%)` }"
        :title="horse.name"
      >
        <span class="horse" :style="{ backgroundColor: horse.color }">🐎</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lane {
  display: flex;
  align-items: center;
  border-bottom: 1px dashed #999;
  height: 44px;
}
.lane-number {
  width: 28px;
  text-align: center;
  background: #3b6e3b;
  color: #fff;
  align-self: stretch;
  display: grid;
  place-items: center;
}
.track {
  position: relative;
  flex: 1;
  height: 100%;
}
.runner {
  position: absolute;
  top: 50%;
  margin-top: -16px;
}
.horse {
  display: inline-grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 20px;
  transform: scaleX(-1);
}
</style>

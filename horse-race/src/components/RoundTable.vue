<script setup lang="ts">
import type { Horse } from '@/types/race'

defineProps<{
  title: string
  horses: Horse[]
  active?: boolean
}>()
</script>

<template>
  <div class="round-table" :class="{ active }">
    <h3 class="title">{{ title }}</h3>
    <table>
      <thead>
        <tr>
          <th>Pos</th>
          <th>Name</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(horse, index) in horses" :key="horse.id">
          <td>{{ index + 1 }}</td>
          <td>{{ horse.name }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.round-table {
  margin-bottom: 8px;
}
.title {
  font-size: 12px;
  padding: 4px 6px;
  background: #e07b6a;
  color: #fff;
  text-align: center;
}
.active .title {
  background: #c62828;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  background: #fff;
}
th,
td {
  padding: 3px 6px;
  border-bottom: 1px solid #eee;
  text-align: left;
}
th {
  background: #f7f7f7;
  font-weight: 600;
}
.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 4px;
}
</style>

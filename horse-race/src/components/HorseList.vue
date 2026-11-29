<script setup lang="ts">
import { useHorsesStore } from '@/stores/horses'
import { storeToRefs } from 'pinia'

const { horses } = storeToRefs(useHorsesStore())
</script>

<template>
  <section class="panel">
    <h2 class="panel-title horses">Horse List (1- {{ horses.length }})</h2>
    <div class="panel-body">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Condition</th>
            <th>Color</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="horse in horses" :key="horse.id">
            <td>
              {{ horse.name }}
            </td>
            <td>
              {{ horse.condition }}
            </td>
            <td>
              <span class="swatch" :style="{ backgroundColor: horse.color }"></span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  background: #fff;
}
th,
td {
  padding: 4px 6px;
  border-bottom: 1px solid #eee;
  text-align: left;
}
th {
  background: #f7f7f7;
  position: sticky;
  top: 0;
}
.swatch {
  display: inline-block;
  width: 28px;
  height: 12px;
  border-radius: 3px;
}
</style>

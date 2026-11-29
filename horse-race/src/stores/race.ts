import { defineStore } from 'pinia'
import { useHorsesStore } from './horses'
import { computed, ref } from 'vue'
import type { RaceStatus, Round, RoundResult } from '@/types/race'
import { calculateStep, generateSchedule } from '@/services/raceEngine'
import { ROUND_COUNT } from '@/constants/race'

export const useRaceStore = defineStore('race', () => {
  const horsesStore = useHorsesStore()

  //state
  const status = ref<RaceStatus>('idle')
  const currentRoundIndex = ref<number>(0)
  const schedule = ref<Round[]>([])
  //positions should not be an array. if so, we had to find every horse by find ant it would not be fast
  const positions = ref<Record<number, number>>({})
  const finishOrder = ref<number[]>([])
  const results = ref<RoundResult[]>([])

  //getters
  const canGenerate = computed(() => status.value !== 'running')

  const canStart = computed(() => status.value === 'ready' || status.value === 'paused')

  const currentRound = computed(() => schedule.value[currentRoundIndex.value])

  //helpers
  const resetRoundProgress = (round: Round | undefined) => {
    positions.value = Object.fromEntries((round?.horseIds ?? []).map((id) => [id, 0]))
    finishOrder.value = []
  }

  const finishRound = (round: Round) => {
    results.value.push({ roundId: round.id, rankings: [...finishOrder.value] })
    const nextRoundIndex = currentRoundIndex.value + 1
    if (nextRoundIndex >= schedule.value.length) {
      status.value = 'finished'
      return
    }

    currentRoundIndex.value = nextRoundIndex
    resetRoundProgress(schedule.value[nextRoundIndex])
  }

  const generate = () => {
    if (!canGenerate.value) return
    if (!horsesStore.hasHorses) horsesStore.generate()

    schedule.value = generateSchedule(horsesStore.horses)
    results.value = []
    status.value = 'ready'
    currentRoundIndex.value = 0
    resetRoundProgress(schedule.value[0])
  }

  const start = () => {
    if (canStart.value) status.value = 'running'
  }

  const pause = () => {
    if (status.value === 'running') status.value = 'paused'
  }

  // amout of timeMs has passed move the horses
  const updateHorseRacePositions = (timeMs: number) => {
    const round = currentRound.value
    if (status.value !== 'running' || !round) return

    round.horseIds.forEach((horseId) => {
      if (finishOrder.value.includes(horseId)) return
      const horse = horsesStore.getHorse(horseId)
      if (!horse) return

      const nextPosition = (positions.value[horseId] ?? 0) + calculateStep(horse.condition, timeMs)
      positions.value[horseId] = Math.min(nextPosition, round.distance)
      if (nextPosition >= round.distance) finishOrder.value.push(horseId)
    })

    if (finishOrder.value.length === round.horseIds.length) finishRound(round)
  }
  return {
    status,
    schedule,
    currentRoundIndex,
    positions,
    results,
    currentRound,
    canGenerate,
    canStart,
    generate,
    start,
    pause,
    updateHorseRacePositions,
  }
})

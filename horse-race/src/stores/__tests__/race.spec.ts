import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useRaceStore } from '../race'
import { ROUND_COUNT } from '@/constants/race'
import { calculateStep } from '@/services/raceEngine'

describe('race store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('should return false when status "running"', () => {
    const store = useRaceStore()
    store.status = 'running'
    expect(store.canGenerate).toBe(false)
  })

  it('becomes ready with a full schedule after generate', () => {
    const store = useRaceStore()
    store.generate()
    expect(store.status).toBe('ready')
    expect(store.schedule).toHaveLength(ROUND_COUNT)
  })

  it('ignores start before generate', () => {
    const store = useRaceStore()
    store.start()
    expect(store.status).toBe('idle')
  })

  it('can pause and resume', () => {
    const store = useRaceStore()
    store.generate()
    store.start()
    store.pause()
    expect(store.status).toBe('paused')
    store.start()
    expect(store.status).toBe('running')
  })

  it('does not regenerate while running', () => {
    const store = useRaceStore()
    store.generate()
    const firstSchedule = store.schedule
    store.start()
    store.generate()
    expect(store.schedule).toBe(firstSchedule)
  })

  it('does not move horses while paused', () => {
    const store = useRaceStore()
    store.generate()
    store.start()
    store.pause()
    store.updateHorseRacePositions(60_000)
    expect(store.results).toHaveLength(0)
  })

  it('records a result and moves to the next round when a round ends', () => {
    const store = useRaceStore()
    store.generate()
    store.start()
    store.updateHorseRacePositions(60_000)
    expect(store.results).toHaveLength(1)
    expect(store.results[0]!.rankings).toHaveLength(10)
    expect(store.currentRoundIndex).toBe(1)
  })

  it('finishes after all rounds', () => {
    const store = useRaceStore()
    store.generate()
    store.start()
    for (let i = 0; i < ROUND_COUNT; i++) {
      store.updateHorseRacePositions(60_000)
    }
    expect(store.status).toBe('finished')
    expect(store.results).toHaveLength(ROUND_COUNT)
  })
})

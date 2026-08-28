import { defineStore } from 'pinia'
import { createJob } from '../Api/mockApi'

export const useJobStore = defineStore('jobs', {
  state: () => ({
    jobs: [],
    loading: false,
    error: ''
  }),

  getters: {
    revenueToday: (state) =>
      state.jobs.reduce((sum, job) => sum + job.total, 0),

    labourCollected: (state) =>
      state.jobs.length * 20000,

    activeJobs: (state) => state.jobs.length
  },

  actions: {
    async saveJob(job) {
      this.loading = true
      this.error = ''

      try {
        const saved = await createJob(job)
        this.jobs.push(saved)
      } catch (e) {
        this.error = 'Failed to save job'
      } finally {
        this.loading = false
      }
    }
  }
})
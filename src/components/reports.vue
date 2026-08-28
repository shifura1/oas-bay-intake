<script setup>
import { useJobStore } from '../stores/jobs'
import { usePartsStore } from '../stores/parts'

const jobs = useJobStore()
const parts = usePartsStore()
</script>

<template>
  <div class="container py-4">

    <h2 class="mb-4">Manager Dashboard</h2>

    <div class="row g-3">

      <div class="col-md-3">
        <div class="card summary">
          <h6>Total Revenue</h6>
          <h3>UGX {{ jobs.revenueToday.toLocaleString() }}</h3>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card summary">
          <h6>Labour Collected</h6>
          <h3>UGX {{ jobs.labourCollected.toLocaleString() }}</h3>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card summary">
          <h6>Cars Serviced</h6>
          <h3>{{ jobs.activeJobs }}</h3>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card summary">
          <h6>Low Stock</h6>
          <h3>{{ parts.lowStockParts.length }}</h3>
        </div>
      </div>

    </div>

    <div class="card mt-4 p-3">
      <h5>Recent Jobs</h5>

      <table class="table">
        <thead>
          <tr>
            <th>Plate</th>
            <th>Owner</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="job in jobs.jobs"
            :key="job.plate"
          >
            <td>{{ job.plate }}</td>
            <td>{{ job.owner }}</td>
            <td>UGX {{ job.total.toLocaleString() }}</td>
          </tr>
        </tbody>

      </table>
    </div>

  </div>
</template>

<style scoped>
.summary{
  padding:20px;
  text-align:center;
  border-radius:12px;
}

.summary h6{
  color:gray;
}

.summary h3{
  color:#0d6efd;
  font-weight:bold;
}
</style>
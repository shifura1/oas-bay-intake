<script setup>
import { useJobStore } from '../stores/jobs'

const jobs = useJobStore()
</script>

<template>
	<main class="container page">
		<header class="page-heading">
			<div>
				<p class="eyebrow">Technician workspace</p>
				<h1>Service Bays</h1>
			</div>
			<strong>{{ jobs.activeJobs }} active jobs</strong>
		</header>
		<p v-if="jobs.jobs.length === 0" class="empty-state">No jobs are currently assigned to a service bay.</p>
		<div v-else class="job-list">
			<RouterLink v-for="job in jobs.jobs" :key="job.plate" :to="`/jobs/${job.plate}`" class="job-row">
				<strong>{{ job.plate }}</strong>
				<span>{{ job.owner }}</span>
				<span>{{ job.status || 'In service' }}</span>
			</RouterLink>
		</div>
	</main>

</template>

<style scoped>
.page-heading, .job-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.page-heading { margin-bottom: 20px; }
.eyebrow { margin: 0 0 4px; color: #2563eb; font-size: 12px; font-weight: 700; text-transform: uppercase; }
h1 { margin: 0; }
.page-heading > strong { color: #64748b; font-size: 13px; }
.empty-state { color: #64748b; }
.job-list { display: grid; gap: 10px; }
.job-row { padding: 16px; background: white; border: 1px solid #e2e8f0; border-radius: 8px; color: #1f2937; text-decoration: none; }
.job-row:hover { border-color: #2563eb; }
.job-row span { color: #64748b; font-size: 13px; }
</style>
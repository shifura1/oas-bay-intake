<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useJobStore } from '../stores/jobs'

const route = useRoute()
const jobs = useJobStore()
const job = computed(() => jobs.jobs.find((item) => item.plate === route.params.plate))
</script>

<template>
	<main class="container page">
		<RouterLink to="/bays" class="back-link">Back to bays</RouterLink>
		<h1>Job Details</h1>
		<section v-if="job" class="job-card">
			<h2>{{ job.plate }}</h2>
			<p><strong>Owner:</strong> {{ job.owner }}</p>
			<p><strong>Total:</strong> UGX {{ job.total.toLocaleString() }}</p>
		</section>
		<p v-else class="empty-state">This job could not be found.</p>
	</main>

</template>

<style scoped>
.back-link { display: inline-block; margin-bottom: 18px; color: #2563eb; }
h1 { margin-bottom: 20px; }
.job-card { padding: 20px; background: white; border: 1px solid #e2e8f0; border-radius: 8px; }
.job-card h2 { margin-top: 0; }
.empty-state { color: #64748b; }
</style>
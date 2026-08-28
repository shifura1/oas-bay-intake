<script setup>
import { usePartsStore } from '../stores/parts'

const parts = usePartsStore()
</script>

<template>
	<main class="container page">
		<header class="page-heading">
			<div>
				<p class="eyebrow">Inventory</p>
				<h1>Parts Catalogue</h1>
			</div>
			<span>{{ parts.parts.length }} parts tracked</span>
		</header>
		<p v-if="parts.parts.length === 0" class="empty-state">No parts are currently available.</p>
		<div v-else class="parts-list">
			<article v-for="part in parts.parts" :key="part.id" class="part-row">
				<div>
					<h2>{{ part.name }}</h2>
					<p>UGX {{ part.unitPrice.toLocaleString() }} per unit</p>
				</div>
				<strong :class="{ low: part.qtyInStock === 0 }">{{ part.qtyInStock }} in stock</strong>
			</article>
		</div>
	</main>

</template>

<style scoped>
.page-heading, .part-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.page-heading { margin-bottom: 20px; }
.eyebrow { margin: 0 0 4px; color: #2563eb; font-size: 12px; font-weight: 700; text-transform: uppercase; }
h1, h2, p { margin-top: 0; }
h1 { margin-bottom: 0; }
.page-heading > span, .part-row > strong { color: #64748b; font-size: 13px; }
.parts-list { display: grid; gap: 10px; }
.part-row { padding: 16px; background: white; border: 1px solid #e2e8f0; border-radius: 8px; }
.part-row h2 { margin-bottom: 4px; font-size: 16px; }
.part-row p { margin-bottom: 0; color: #64748b; font-size: 13px; }
.part-row .low { color: #dc2626; }
.empty-state { color: #64748b; }
</style>
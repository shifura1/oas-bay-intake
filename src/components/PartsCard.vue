<script setup>
import { onMounted } from 'vue'
import { usePartsStore } from '../stores/parts'

const store = usePartsStore()

onMounted(() => {
  store.fetchParts()
})
</script>

<template>
  <!-- Loading -->
  <div v-if="store.loading" class="text-center mt-5">
    <div class="spinner-border text-primary"></div>
    <p>Loading parts...</p>
  </div>

  <!-- Error -->
  <div v-else-if="store.error" class="alert alert-danger mt-4">
    {{ store.error }}
  </div>

  <!-- Success -->
  <div v-else class="container mt-4">
    <h2 class="mb-4">Parts Catalogue</h2>

    <div class="row">
      <div
        class="col-md-4 mb-3"
        v-for="part in store.parts"
        :key="part.id"
      >
        <div class="card p-3 shadow-sm">
          <h5>{{ part.name }}</h5>
          <p>UGX {{ part.unitPrice.toLocaleString() }}</p>
          <p>Stock: {{ part.qtyInStock }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
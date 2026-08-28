<script setup>
import { ref, computed } from 'vue'
import PartCard from '../components/PartCard.vue'

const parts = ref([
  {
    id: 1,
    name: 'Engine Oil',
    unitPrice: 79000,
    qtyInStock: 12
  },
  {
    id: 2,
    name: 'Brake Fluid',
    unitPrice: 13000,
    qtyInStock: 6
  },
  {
    id: 3,
    name: 'Oil Filter',
    unitPrice: 18000,
    qtyInStock: 1
  }
])

function issuePart(id) {
  const part = parts.value.find(p => p.id === id)

  if (part && part.qtyInStock > 0) {
    part.qtyInStock--
  }
}

const lowStockParts = computed(() =>
  parts.value.filter(p => p.qtyInStock === 0)
)
</script>

<template>
  <div class="container mt-4">

    <!-- Restock Banner -->
    <div
      v-show="lowStockParts.length"
      class="alert alert-danger"
    >
      <strong>Restock needed:</strong>

      {{ lowStockParts.map(p => p.name).join(', ') }}
    </div>

    <h2 class="mb-4">Parts Catalogue</h2>

    <div class="row">

      <div
        class="col-md-4 mb-3"
        v-for="part in parts"
        :key="part.id"
      >
        <PartCard
          :id="part.id"
          :name="part.name"
          :unitPrice="part.unitPrice"
          :qtyInStock="part.qtyInStock"
          @issue="issuePart"
        />
      </div>

    </div>

  </div>
</template>
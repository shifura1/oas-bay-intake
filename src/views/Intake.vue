<script setup>
import { reactive, computed, onMounted } from 'vue'
import JobCardForm from '../components/JobCardForm.vue'
import PartCard from '../components/partCard.vue'
import ConfirmationCard from '../components/confirmationCard.vue'

const jobCard = reactive({
  plate: '',
  owner: '',
  vehicleClass: '',
  services: [],
  parts: [],
})

const services = [
  {
    id: 1,
    name: 'Oil Change',
    price: 20000,
  },
  {
    id: 2,
    name: 'Gearbox Oil Change',
    price: 25000,
  },
  {
    id: 3,
    name: 'Brake Fluid Change',
    price: 15000,
  },
  {
    id: 4,
    name: 'Wheel Alignment',
    price: 30000,
  },
  {
    id: 5,
    name: 'Wheel Balancing',
    price: 20000,
  },
]

const parts = reactive([])

const LABOUR_CHARGE = 20000

onMounted(() => {
  console.log('OAS Bay Intake loaded')

  // Simulating data fetched from the server
  parts.push(
    {
      id: 1,
      name: 'Engine Oil (20W-50)',
      unitPrice: 120000,
      qtyInStock: 10,
    },
    {
      id: 2,
      name: 'Oil Filter',
      unitPrice: 18000,
      qtyInStock: 8,
    },
    {
      id: 3,
      name: 'Brake Fluid',
      unitPrice: 15000,
      qtyInStock: 5,
    },
    {
      id: 4,
      name: 'Brake Pads (Front)',
      unitPrice: 45000,
      qtyInStock: 4,
    },
  )
})

const serviceTotal = computed(() => {
  return jobCard.services.reduce((total, serviceId) => {
    const service = services.find((item) => item.id === serviceId)

    return total + (service ? service.price : 0)
  }, 0)
})

const partsTotal = computed(() => {
  return jobCard.parts.reduce((total, part) => {
    return total + part.unitPrice
  }, 0)
})

const runningTotal = computed(() => {
  return LABOUR_CHARGE + serviceTotal.value + partsTotal.value
})

function issuePart(part) {
  if (part.qtyInStock <= 0) {
    return
  }

  part.qtyInStock--

  jobCard.parts.push({
    id: part.id,
    name: part.name,
    unitPrice: part.unitPrice,
  })
}

function getServiceName(serviceId) {
  const service = services.find((item) => item.id === serviceId)

  return service ? service.name : ''
}
</script>

<template>
  <div class="app">
    <!-- Page Header -->
    <header class="page-header">
      <div class="container header-content">
        <p class="company-name">OYERA AUTO SERVICE BAY LTD</p>

        <h1>OAS Bay Job Card Intake</h1>

        <p class="subtitle">Register vehicle details, select services and issue parts.</p>
      </div>
    </header>
    <main class="container">
      <!-- Job Card Form -->
      <section class="section">
        <JobCardForm
          v-model:plate="jobCard.plate"
          v-model:owner="jobCard.owner"
          v-model:vehicleClass="jobCard.vehicleClass"
          v-model:services="jobCard.services"
          :service-list="services"
          :labour-charge="LABOUR_CHARGE"
        />
      </section>
      <!-- Parts Catalogue -->
      <section class="section">
        <div class="section-title">
          <h2>Parts Catalogue</h2>
          <p>Select parts to issue to this job.</p>
        </div>

        <div class="parts-grid">
          <PartCard
            v-for="part in parts"
            :key="part.id"
            :name="part.name"
            :unit-price="part.unitPrice"
            :qty-in-stock="part.qtyInStock"
            @issue-part="issuePart(part)"
          />
        </div>
      </section>

      <!-- Confirmation -->
      <ConfirmationCard
        :plate="jobCard.plate"
        :owner="jobCard.owner"
        :vehicle-class="jobCard.vehicleClass"
        :services="jobCard.services"
        :parts="jobCard.parts"
        :labour="LABOUR_CHARGE"
        :service-total="serviceTotal"
        :parts-total="partsTotal"
        :total="runningTotal"
        :get-service-name="getServiceName"
      />
    </main>
  </div>
</template>

<style scoped>
.page-header {
  width: min(950px, 92%);
  margin: 25px auto 20px;
  background: #49515e;
  padding: 20px;
  border-radius: 10px;
  color: white;
}
</style>
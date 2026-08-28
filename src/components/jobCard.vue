<script setup>
import { reactive, ref, computed } from 'vue'
import { useJobStore } from '../stores/jobs'

const jobStore = useJobStore()

const labourCharge = 20000

const technicians = ['Shadu', 'Hazel', 'Emma']

const bays = [
  { name: 'Bay 1', status: 'Free' },
  { name: 'Bay 2', status: 'Occupied' },
  { name: 'Bay 3', status: 'Free' },
]

const services = ref([
  { name: 'Engine Oil', price: 79000 },
  { name: 'Gearbox Oil', price: 85000 },
  { name: 'Wheel Alignment', price: 30000 },
  { name: 'Balancing', price: 20000 },
  { name: 'Brake Fluid', price: 13000 },
  { name: 'Oil Filter', price: 18000 },
])

const form = reactive({
  plate: '',
  owner: '',
  contact: '',
  vehicleClass: '',
  bay: '',
  technician: [],
  services: [],
})

const touched = reactive({
  plate: false,
  owner: false,
  contact: false,
  vehicleClass: false,
  bay: false,
  services: false,
})

const freeBays = computed(() => bays.filter((bay) => bay.status === 'Free'))

const servicesTotal = computed(() => form.services.reduce((sum, service) => sum + service.price, 0))

const grandTotal = computed(() => labourCharge + servicesTotal.value)

const plateValid = computed(() => /^[A-Z]{3}\s\d{3}[A-Z]$/.test(form.plate))

const ownerValid = computed(() => /^[A-Za-z ]{2,}$/.test(form.owner))

const contactValid = computed(() => /^\d{10}$/.test(form.contact))

const vehicleValid = computed(() => form.vehicleClass !== '')
const bayValid = computed(() => form.bay !== '')
const servicesValid = computed(() => form.services.length > 0)

const engineOilValid = computed(() => {
  const item = services.value.find((s) => s.name === 'Engine Oil')
  return item.price >= 79000 && item.price <= 200000
})

const brakeFluidValid = computed(() => {
  const item = services.value.find((s) => s.name === 'Brake Fluid')
  return item.price >= 13000 && item.price <= 20000
})

const oilFilterValid = computed(() => {
  const item = services.value.find((s) => s.name === 'Oil Filter')
  return item.price >= 15000 && item.price <= 20000
})

const errorCount = computed(() => {
  let errors = 0

  if (!plateValid.value) errors++
  if (!ownerValid.value) errors++
  if (!contactValid.value) errors++
  if (!vehicleValid.value) errors++
  if (!bayValid.value) errors++
  if (!servicesValid.value) errors++
  if (!engineOilValid.value) errors++
  if (!brakeFluidValid.value) errors++
  if (!oilFilterValid.value) errors++

  return errors
})

const isFormValid = computed(() => errorCount.value === 0)

async function submitForm() {
  await jobStore.saveJob({
    plate: form.plate,
    owner: form.owner,
    contact: form.contact,
    vehicleClass: form.vehicleClass,
    bay: form.bay,
    technicians: form.technician,
    services: form.services,
    total: grandTotal.value,
  })

  alert('Job Card Created!')
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow p-4">
      <h3 class="mb-4 text-center">OAS Bay Job Card Intake</h3>

      <form @submit.prevent="submitForm">
        <!-- Plate -->
        <div class="mb-3">
          <label class="form-label">Plate Number</label>
          <input
            v-model="form.plate"
            @blur="touched.plate = true"
            class="form-control"
            placeholder="UBK 123A"
          />
          <small v-if="touched.plate && !plateValid" class="text-danger">
            Format should be UBK 123A
          </small>
        </div>

        <!-- Owner -->
        <div class="mb-3">
          <label class="form-label">Owner Name</label>
          <input v-model="form.owner" @blur="touched.owner = true" class="form-control" />
          <small v-if="touched.owner && !ownerValid" class="text-danger">
            Letters only (minimum 2 characters)
          </small>
        </div>

        <!-- Contact -->
        <div class="mb-3">
          <label class="form-label">Owner Contact</label>
          <input
            v-model="form.contact"
            @blur="touched.contact = true"
            class="form-control"
            placeholder="0771234567"
          />
          <small v-if="touched.contact && !contactValid" class="text-danger">
            Contact must contain exactly 10 digits
          </small>
        </div>

        <!-- Vehicle -->
        <div class="mb-3">
          <label class="form-label">Vehicle Class</label>
          <select
            v-model="form.vehicleClass"
            @blur="touched.vehicleClass = true"
            class="form-select"
          >
            <option disabled value="">Select class</option>
            <option>Small</option>
            <option>Commercial</option>
            <option>Heavy</option>
          </select>
        </div>

        <!-- Bay -->
        <div class="mb-3">
          <label class="form-label">Assign Bay</label>
          <select v-model="form.bay" @blur="touched.bay = true" class="form-select">
            <option disabled value="">Choose Bay</option>

            <option v-for="bay in freeBays" :key="bay.name" :value="bay.name">
              {{ bay.name }}
            </option>
          </select>
        </div>

        <!-- Technicians -->
        <div class="mb-3">
          <label class="form-label fw-bold">Technicians</label>

          <div class="form-check" v-for="tech in technicians" :key="tech">
            <input
              class="form-check-input"
              type="checkbox"
              :value="tech"
              v-model="form.technician"
            />

            <label class="form-check-label">
              {{ tech }}
            </label>
          </div>
        </div>

        <!-- Services -->
        <div class="mb-3">
          <label class="form-label fw-bold">Services</label>

          <div class="form-check" v-for="service in services" :key="service.name">
            <input
              class="form-check-input"
              type="checkbox"
              :value="service"
              v-model="form.services"
              @change="touched.services = true"
            />

            <label class="form-check-label">
              {{ service.name }} — UGX {{ service.price.toLocaleString() }}
            </label>
          </div>

          <small v-if="touched.services && !servicesValid" class="text-danger">
            Select at least one service
          </small>
        </div>

        <!-- Labour -->
        <div class="mb-3">
          <label class="form-label">Labour Charge</label>
          <input class="form-control" :value="labourCharge.toLocaleString()" readonly />
        </div>

        <!-- Total -->
        <div class="alert alert-primary d-flex justify-content-between">
          <strong>Total</strong>
          <strong>UGX {{ grandTotal.toLocaleString() }}</strong>
        </div>

        <!-- Error Count -->
        <div class="alert alert-warning text-center">{{ errorCount }} errors remaining</div>

        <!-- API Error -->
        <div v-if="jobStore.error" class="alert alert-danger">
          {{ jobStore.error }}
        </div>

        <!-- Submit -->
        <button class="btn btn-success w-100" :disabled="jobStore.loading || !isFormValid">
          {{ jobStore.loading ? 'Saving...' : 'Create Job Card' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.card {
  max-width: 700px;
  margin: auto;
  border-radius: 15px;
}

h3 {
  color: #0d6efd;
  font-weight: bold;
}

.alert {
  font-size: 1.05rem;
}
</style>

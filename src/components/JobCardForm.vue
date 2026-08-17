<script setup>
import { computed } from 'vue'

const plate = defineModel('plate')
const owner = defineModel('owner')
const vehicleClass = defineModel('vehicleClass')
const selectedServices = defineModel('services')

// props
const props = defineProps({
  serviceList: {
    type: Array,
    required: true,
  },

  labourCharge: {
    type: Number,
    required: true,
  },
})

// Plate format:
// 3 letters + space + 3 numbers + 1 letter
// Example: UBK 123A

const plateRegex = /^[A-Z]{3} [0-9]{3}[A-Z]$/

// Owner:
// Alphabets and spaces only, minimum 2 characters

const ownerRegex = /^[A-Za-z ]{2,}$/

const plateValid = computed(() => {
  if (!plate.value) {
    return true
  }

  return plateRegex.test(plate.value)
})

const ownerValid = computed(() => {
  if (!owner.value) {
    return true
  }

  return ownerRegex.test(owner.value)
})
</script>

<template>
  <div class="job-form">
    <div class="form-header">
      <h2>Vehicle Job Card Intake</h2>

      <p>Enter the vehicle details and select the services required.</p>
    </div>

    <div class="form-grid">
      <!-- Plate Number -->

      <div class="form-group">
        <label for="plate"> Plate Number </label>

        <input
          id="plate"
          type="text"
          v-model="plate"
          @input="plate = plate.toUpperCase()"
          placeholder="UBK 123A"
          maxlength="8"
        />

        <small> Format: UBK 123A </small>

        <!-- Plate validation -->

        <p v-if="plate && !plateValid" class="error">Plate must follow the format UBK 123A.</p>

        <p v-if="plate && plateValid" class="success">Valid plate number.</p>
      </div>

      <!-- Owner Name -->

      <div class="form-group">
        <label for="owner"> Owner Name </label>

        <input id="owner" type="text" v-model="owner" placeholder="Mukasa James" />

        <small> Alphabets only, minimum 2 characters </small>

        <!-- Owner validation -->

        <p v-if="owner && !ownerValid" class="error">Owner name must contain alphabets only.</p>

        <p v-if="owner && ownerValid" class="success">Valid owner name.</p>
      </div>

      <!-- Vehicle Class -->

      <div class="form-group">
        <label for="vehicleClass"> Vehicle Class </label>

        <select id="vehicleClass" v-model="vehicleClass">
          <option value="" disabled>Select vehicle class</option>

          <option value="Heavy">Heavy</option>

          <option value="Small">Small</option>

          <option value="Commercial">Commercial</option>
        </select>
      </div>

      <!-- Labour Charge -->

      <div class="form-group">
        <label for="labour"> Labour Charge </label>

        <input
          id="labour"
          type="text"
          :value="`UGX ${props.labourCharge.toLocaleString()}`"
          disabled
        />

        <small> Fixed charge per job </small>
      </div>
    </div>

    <div class="services-section">
      <h3>Select Services</h3>

      <p class="services-description">Select one or more services required for this vehicle.</p>

      <div class="services-list">
        <label v-for="service in props.serviceList" :key="service.id" class="service-item">
          <div class="service-left">
            <input type="checkbox" :value="service.id" v-model="selectedServices" />

            <span>
              {{ service.name }}
            </span>
          </div>

          <strong> UGX {{ service.price.toLocaleString() }} </strong>
        </label>
      </div>
    </div>
  </div>
</template>

<style scoped>
.job-form {
  background: white;
  padding: 18px;
  border-radius: 10px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.06);
}

.form-header {
  margin-bottom: 15px;
}

.form-header h2 {
  margin: 0 0 4px;
  font-size: 21px;
  color: #0d6efd;
}

.form-header p {
  margin: 0;
  font-size: 13px;
  color: #6b7280;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 4px;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 13px;
  background: white;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #0d6efd;
}

.form-group input:disabled {
  background: #f3f4f6;
  cursor: not-allowed;
  font-weight: 600;
}

.form-group small {
  margin-top: 3px;
  color: #6b7280;
  font-size: 10px;
}

.error {
  margin: 3px 0 0;
  color: #dc2626;
  font-size: 11px;
  font-weight: 600;
}

.success {
  margin: 3px 0 0;
  color: #16a34a;
  font-size: 11px;
  font-weight: 600;
}

.services-section {
  margin-top: 18px;
}

.services-section h3 {
  margin: 0 0 3px;
  font-size: 16px;
}

.services-description {
  color: #6b7280;
  margin: 0 0 10px;
  font-size: 12px;
}

.services-list {
  display: grid;
  gap: 7px;
}

.service-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 11px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
  font-size: 13px;
}

.service-item:hover {
  background: #f8fafc;
  border-color: #0d6efd;
}

.service-left {
  display: flex;
  align-items: center;
  gap: 7px;
}

.service-left input {
  width: 14px;
  height: 14px;
  cursor: pointer;
}

.service-item strong {
  font-size: 12px;
  color: #111827;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .job-form {
    padding: 15px;
  }
}
</style>

<script setup>
defineProps({
  plate: {
    type: String,
    required: true,
  },

  owner: {
    type: String,
    required: true,
  },

  vehicleClass: {
    type: String,
    required: true,
  },

  services: {
    type: Array,
    required: true,
  },

  parts: {
    type: Array,
    required: true,
  },

  labour: {
    type: Number,
    required: true,
  },

  serviceTotal: {
    type: Number,
    required: true,
  },

  partsTotal: {
    type: Number,
    required: true,
  },

  total: {
    type: Number,
    required: true,
  },

  getServiceName: {
    type: Function,
    required: true,
  },
})
</script>

<template>
  <section class="confirmation-card">
    <div class="confirmation-header">
      <div>
        <p>OAS BAY</p>
        <h2>Job Card Confirmation</h2>
      </div>

      <span class="status"> INTAKE </span>
    </div>

    <div class="customer-details">
      <div>
        <span>Plate</span>
        <strong>
          {{ plate || 'Not entered' }}
        </strong>
      </div>

      <div>
        <span>Owner</span>
        <strong>
          {{ owner || 'Not entered' }}
        </strong>
      </div>

      <div>
        <span>Class</span>
        <strong>
          {{ vehicleClass || 'Not selected' }}
        </strong>
      </div>
    </div>

    <div class="summary-section">
      <h3>Services</h3>

      <div v-if="services.length > 0">
        <div v-for="serviceId in services" :key="serviceId" class="summary-item">
          <span>
            {{ getServiceName(serviceId) }}
          </span>
        </div>
      </div>

      <p v-else class="placeholder">None selected</p>
    </div>

    <div class="summary-section">
      <h3>Parts</h3>

      <div v-if="parts.length > 0">
        <div v-for="(part, index) in parts" :key="`${part.id}-${index}`" class="summary-item">
          <span>
            {{ part.name }}
          </span>

          <strong> UGX {{ part.unitPrice.toLocaleString() }} </strong>
        </div>
      </div>

      <p v-else class="placeholder">None selected</p>
    </div>

    <div class="totals">
      <div>
        <span>Labour</span>
        <strong> UGX {{ labour.toLocaleString() }} </strong>
      </div>

      <div>
        <span>Services</span>
        <strong> UGX {{ serviceTotal.toLocaleString() }} </strong>
      </div>

      <div>
        <span>Parts</span>
        <strong> UGX {{ partsTotal.toLocaleString() }} </strong>
      </div>

      <div class="grand-total">
        <span>TOTAL</span>
        <strong> UGX {{ total.toLocaleString() }} </strong>
      </div>
    </div>
  </section>
</template>

<style scoped>
.confirmation-card {
  width: 100%;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.confirmation-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
}

.confirmation-header p {
  margin: 0 0 2px;
  font-size: 10px;
  font-weight: 700;
  color: #6b7280;
  letter-spacing: 1px;
}

.confirmation-header h2 {
  margin: 0;
  font-size: 19px;
  font-weight: 600;
  color: #0d6efd;
}

.status {
  padding: 5px 9px;
  border-radius: 5px;
  background: #e0f2fe;
  color: #0369a1;
  font-size: 10px;
  font-weight: 700;
}

.customer-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 16px;
}

.customer-details > div {
  padding: 9px 11px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

.customer-details span {
  display: block;
  margin-bottom: 3px;
  color: #6b7280;
  font-size: 10px;
}

.customer-details strong {
  display: block;
  color: #1f2937;
  font-size: 13px;
  font-weight: 600;
}
.summary-section {
  margin-top: 13px;
}

.summary-section h3 {
  margin: 0 0 7px;
  font-size: 13px;
  font-weight: 600;
  color: #1f2937;
}

/* Each service / part */

.summary-item {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 6px 0;

  border-bottom: 1px solid #f1f5f9;

  font-size: 12px;
  color: #374151;
}

.summary-item strong {
  font-size: 11px;
  font-weight: 600;
  color: #1f2937;
}

/* Nothing selected */

.placeholder {
  margin: 0;
  color: #9ca3af;
  font-size: 11px;
  font-style: italic;
}

.totals {
  margin-top: 15px;
  padding-top: 10px;
  border-top: 2px solid #e5e7eb;
}

/* Labour / Services / Parts */

.totals > div {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 5px 0;

  font-size: 12px;
  color: #4b5563;
}

.totals > div strong {
  font-size: 12px;
  font-weight: 600;
  color: #1f2937;
}

.totals .grand-total {
  margin-top: 7px;
  padding-top: 10px;

  border-top: 1px solid #d1d5db;

  font-size: 16px;
  font-weight: 700;
}

.totals .grand-total strong {
  font-size: 16px;
  font-weight: 700;
  color: #0d6efd;
}


@media (max-width: 600px) {
  .confirmation-card {
    padding: 14px;
  }

  .customer-details {
    grid-template-columns: 1fr;
  }

  .confirmation-header h2 {
    font-size: 17px;
  }

  .totals .grand-total,
  .totals .grand-total strong {
    font-size: 14px;
  }
}
</style>

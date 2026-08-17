<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },

  unitPrice: {
    type: Number,
    required: true,
  },

  qtyInStock: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['issue-part'])

function issuePart() {
  emit('issue-part')
}
</script>

<template>
  <div class="part-card">
    <div class="part-icon">🔧</div>

    <h3>
      {{ name }}
    </h3>

    <p class="price">UGX {{ unitPrice.toLocaleString() }}</p>

    <p class="stock">
      Stock:
      <strong>
        {{ qtyInStock }}
      </strong>
    </p>

    <button v-if="qtyInStock > 0" type="button" @click="issuePart">Issue to Job</button>

    <span v-else class="out-of-stock"> Out of Stock </span>
  </div>
</template>

<style scoped>
.part-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  min-height: 150px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* Part icon */
.part-icon {
  font-size: 20px;
  margin-bottom: 5px;
}

/* Part name */
.part-card h3 {
  margin: 0 0 5px;
  font-size: 13px;
  font-weight: 600;
  color: #1f2937;
}

/* Price */
.part-price {
  margin: 0 0 5px;
  font-size: 12px;
  font-weight: 600;
  color: #0d6efd;
}

/* Stock */
.stock {
  margin: 0 0 9px;
  font-size: 11px;
  color: #6b7280;
}

.stock strong {
  font-size: 11px;
}

/* Issue button */
.issue-btn {
  width: 100%;
  padding: 7px;
  border: none;
  border-radius: 5px;
  background: #0d6efd;
  color: white;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.issue-btn:hover {
  background: #084298;
}

/* Out of stock */
.out-of-stock {
  display: block;
  width: 100%;
  padding: 7px;
  text-align: center;
  border-radius: 5px;
  background: #fee2e2;
  color: #b91c1c;
  font-size: 11px;
  font-weight: 600;
}
</style>

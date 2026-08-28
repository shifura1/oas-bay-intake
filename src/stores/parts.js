import { defineStore } from 'pinia'

export const usePartsStore = defineStore('parts', {
  state: () => ({
    parts: [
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
        qtyInStock: 5
      },
      {
        id: 3,
        name: 'Oil Filter',
        unitPrice: 18000,
        qtyInStock: 1
      }
    ]
  }),

  getters: {
    lowStockParts: (state) =>
      state.parts.filter(part => part.qtyInStock === 0)
  },

  actions: {
    issuePart(id) {
      const part = this.parts.find(p => p.id === id)

      if (part && part.qtyInStock > 0) {
        part.qtyInStock--
      }
    }
  }
})
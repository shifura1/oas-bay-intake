// src/api/mockApi.js

const parts = [
  { id: 1, name: 'Engine Oil', unitPrice: 79000, qtyInStock: 10 },
  { id: 2, name: 'Brake Fluid', unitPrice: 15000, qtyInStock: 5 },
  { id: 3, name: 'Oil Filter', unitPrice: 18000, qtyInStock: 0 }
]

const jobs = []

export function getParts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(parts), 1200)
  })
}

export function createJob(job) {
  return new Promise((resolve) => {
    setTimeout(() => {
      jobs.push(job)
      resolve(job)
    }, 1000)
  })
}
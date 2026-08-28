# OAS Bay Job Card Intake

OAS Bay helps an auto service team register vehicles and manage service jobs.
Technicians can fill in a job card, choose services, and issue parts. Managers
can check parts stock and view job reports.

## Getting started

You need Node.js installed on your computer.

bash
npm install
npm run dev

Open the local address shown in the terminal, usually `http://localhost:5173`.

## Main pages

- **Intake**: register a vehicle and build its job card.
- **Bays**: view jobs assigned to service bays.
- **Parts**: check current parts and stock levels. This page is available to managers.
- **Reports**: view revenue, labour, serviced cars, and low-stock figures. This page is available to managers.

## Built with

Vue 3, Vite, Vue Router, and Pinia.
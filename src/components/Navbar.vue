<script setup>
import { useUserStore } from '../stores/user'

const user = useUserStore()
</script>

<template>
  <nav class="navbar">
    <div class="navbar-container">

      <!-- Keep this -->
      <RouterLink class="navbar-brand" to="/intake">
        OAS Bay
      </RouterLink>

      <ul class="navbar-nav">
        <li class="nav-item">
          <RouterLink class="nav-link" to="/intake">Intake</RouterLink>
        </li>

        <li class="nav-item">
          <RouterLink class="nav-link" to="/bays">Bays</RouterLink>
        </li>

        <!-- Manager only -->
        <li class="nav-item" v-if="user.role === 'Manager'">
          <RouterLink class="nav-link" to="/parts">Parts</RouterLink>
        </li>

        <li class="nav-item" v-if="user.role === 'Manager'">
          <RouterLink class="nav-link" to="/reports">Reports</RouterLink>
        </li>
      </ul>

      <select class="role-select" v-model="user.role" aria-label="Select user role">
        <option>Technician</option>
        <option>Manager</option>
      </select>

    </div>
  </nav>
</template>

<style scoped>
.navbar{
  padding: 14px 4%;
  background: #1f2937;
  color: white;
}
.navbar-container {
  width: min(1100px, 100%);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 20px;
}
.navbar-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;
}
.role-select {
  padding: 7px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: white;
  color: #1f2937;
}
.navbar-brand{
    font-size: 1.4rem;
}
.nav-link{
  color:#dbeafe;
  text-decoration: none;
    font-weight: 500;
    margin-left:10px;
    transition:.3s;
}
.router-link-active{
    border-bottom:3px solid
}
.nav-link:hover{
    color:white
}
@media (max-width: 600px) {
  .navbar-container {
    align-items: flex-start;
    flex-wrap: wrap;
  }
  .navbar-nav {
    order: 3;
    width: 100%;
    margin-left: 0;
    overflow-x: auto;
  }
  .role-select {
    margin-left: auto;
  }
}
</style>
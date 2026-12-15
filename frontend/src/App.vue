<script setup lang="ts">
import SystemStatus from './modules/system-status/SystemStatus.vue'
</script>

<template>
  <header class="app-header">
    <div class="app-container md-typescale-title-large">Personal Tool</div>
  </header>
  <main class="app-container app-main">
    <SystemStatus />
  </main>
</template>

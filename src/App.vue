<script setup>
import { RouterView } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
</script>

<template>
  <div class="app-layout">
    <Navigation />
    
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Global Reset & Base Styles */
:root {
  --primary: #6366f1;
  --primary-dark: #4f46e5;
  --secondary: #8b5cf6;
  --background: #f8fafc;
  --text: #1f2937;
  --text-light: #6b7280;
}

body {
  margin: 0;
  padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: var(--background);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px 40px;
  box-sizing: border-box;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .main-content {
    padding: 0 12px 24px;
  }
}

@media (max-width: 480px) {
  .main-content {
    padding: 0 8px 20px;
  }
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

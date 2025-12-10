<script setup>
import { computed } from 'vue';

const props = defineProps({
  level: {
    type: Number,
    default: 1
  },
  currentExp: {
    type: Number,
    default: 0
  },
  expToNextLevel: {
    type: Number,
    default: 100
  }
});

const progressPercentage = computed(() => {
  if (props.expToNextLevel === 0) return 100;
  return Math.min((props.currentExp / props.expToNextLevel) * 100, 100);
});
</script>

<template>
  <div class="level-display">
    <div class="level-header">
      <h2>Level {{ level }}</h2>
      <span class="exp-text">{{ currentExp }} / {{ expToNextLevel }} XP</span>
    </div>
    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: progressPercentage + '%' }"></div>
    </div>
  </div>
</template>

<style scoped>
.level-display {
  background: #fff;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  margin-bottom: 20px;
  border: 1px solid #eee;
}

.level-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.level-header h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #333;
}

.exp-text {
  font-size: 0.9rem;
  color: #666;
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 12px;
  background-color: #f0f0f0;
  border-radius: 6px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4caf50, #45a049);
  border-radius: 6px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Responsive Design */
@media (max-width: 768px) {
  .level-display {
    padding: 16px;
    border-radius: 12px;
  }

  .level-header h2 {
    font-size: 1rem;
  }

  .exp-text {
    font-size: 0.85rem;
  }

  .progress-bar {
    height: 10px;
  }
}

@media (max-width: 480px) {
  .level-display {
    padding: 12px;
  }

  .level-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .level-header h2 {
    font-size: 0.95rem;
  }

  .exp-text {
    font-size: 0.8rem;
  }

  .progress-bar {
    height: 8px;
  }
}
</style>
<script setup>
import { ref, computed, onMounted } from 'vue';
import HabitCalendar from '@/components/HabitCalendar.vue';
import { HabitModel } from '@/models/HabitModel';

const habits = ref([]);
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
const selectedDate = ref(`${year}-${month}-${day}`);

onMounted(async () => {
  try {
    habits.value = await HabitModel.getAll();
  } catch (error) {
    console.error("Error loading data:", error);
  }
});

const handleDateSelect = (date) => {
  selectedDate.value = date;
};

const selectedDateHabits = computed(() => {
  return habits.value.map(habit => {
    const habitCopy = Object.assign({}, habit);
    habitCopy.isCompleted = habit.completedDates && habit.completedDates.includes(selectedDate.value);
    return habitCopy;
  });
});

// Helper to format date for display
const formattedSelectedDate = computed(() => {
  // Parse YYYY-MM-DD manually to avoid timezone issues
  const [year, month, day] = selectedDate.value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
});
</script>

<template>
  <div class="calendar-view-page">
    <div class="calendar-section">
      <HabitCalendar 
        :habits="habits" 
        @select-date="handleDateSelect"
      />
    </div>

    <div class="day-details-section">
      <h3>Schedule for {{ formattedSelectedDate }}</h3>
      
      <div class="habits-list">
        <div v-if="habits.length === 0" class="empty-state">
          <p>No habits added yet.</p>
        </div>
        <div v-else class="habits-container">
           <div 
              v-for="habit in selectedDateHabits" 
              :key="habit.id" 
              :class="{ completed: habit.isCompleted }"
              class="habit-item"
           >
              <div class="habit-info">
                <span class="habit-title">{{ habit.name }}</span>
                <span class="habit-freq">{{ habit.frequency }}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calendar-view-page {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.day-details-section {
  background: white;
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.day-details-section h3 {
  font-size: 1.2rem;
  color: #374151;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f3f4f6;
}

.habit-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 0.75rem;
  margin-bottom: 0.75rem;
}

.completed {
  background: #f9fafb;
  border-color: #f9fafb;
  box-shadow: 3px 3px 3px -2px rgba(0, 0, 0, 0.1) inset;
  cursor: not-allowed;
}

.habit-info {
  display: flex;
  flex-direction: column;
}

.habit-title {
  font-weight: 500;
  color: #1f2937;
}

.habit-freq {
  font-size: 0.8rem;
  color: #6b7280;
}

.empty-state {
  text-align: center;
  color: #9ca3af;
  padding: 2rem 0;
}

@media (max-width: 1024px) {
  .calendar-view-page {
    grid-template-columns: 1fr;
    padding: 1.5rem;
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .calendar-view-page {
    padding: 1rem;
    gap: 1rem;
  }

  .day-details-section {
    padding: 1.5rem;
    border-radius: 1rem;
  }

  .day-details-section h3 {
    font-size: 1rem;
    margin-bottom: 1rem;
    padding-bottom: 0.75rem;
  }

  .habit-item {
    padding: 0.75rem;
    gap: 0.75rem;
  }

  .habit-title {
    font-size: 0.9rem;
  }

  .habit-freq {
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .calendar-view-page {
    padding: 0.5rem;
    gap: 0.75rem;
  }

  .day-details-section {
    padding: 1rem;
  }

  .day-details-section h3 {
    font-size: 0.9rem;
  }

  .habit-item {
    padding: 0.5rem;
  }
}
</style>

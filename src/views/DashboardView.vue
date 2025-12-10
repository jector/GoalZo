<script setup>
import { ref, computed, onMounted } from 'vue';
import { HabitModel } from '@/models/HabitModel';
import { UserStatsModel } from '@/models/UserStatsModel';
import HabitCalendar from '@/components/HabitCalendar.vue';
import Gamification from '@/components/gamification.vue';

const habits = ref([]);
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
const selectedDate = ref(`${year}-${month}-${day}`);

// Gamification State
const userLevel = ref(1);
const currentExp = ref(0);
const expToNextLevel = computed(() => userLevel.value * 100);

// Load data from Firestore via Models
onMounted(async () => { 
  try {
    // Load Habits
    habits.value = await HabitModel.getAll();

    // Load User Stats
    const stats = await UserStatsModel.getStats();
    userLevel.value = stats.level;
    currentExp.value = stats.currentExp;
  } catch (error) {
    console.error("Error loading data:", error);
  }
});

const saveUserStats = async () => {
  try {
    await UserStatsModel.saveStats({
      level: userLevel.value,
      currentExp: currentExp.value
    });
  } catch (error) {
    console.error("Error saving user stats:", error);
  }
};



const updateExperience = (amount) => {
  currentExp.value += amount;
  
  // Level Up Logic
  while (currentExp.value >= expToNextLevel.value) {
    currentExp.value -= expToNextLevel.value;
    userLevel.value++;
  }

  // Level Down Logic
  if (currentExp.value < 0) {
    if (userLevel.value > 1) {
      userLevel.value--;
      currentExp.value = expToNextLevel.value + currentExp.value;
    } else {
      currentExp.value = 0;
    }
  }
  
  saveUserStats();
};

const toggleHabitDate = async (habit, date) => {
  if (!habit.completedDates) {
    habit.completedDates = [];
  }
  const index = habit.completedDates.indexOf(date);
  
  if (index > -1) {
    // Unchecking
    habit.completedDates.splice(index, 1);
    updateExperience(-10);
  } else {
    // Checking
    habit.completedDates.push(date);
    updateExperience(10);
  }

  // Update in Firestore via Model
  try {
    await HabitModel.update(habit.id, {
      completedDates: habit.completedDates
    });
  } catch (error) {
    console.error("Error updating habit:", error);
  }
};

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
  const date = new Date(year, month - 1, day - 1);
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
});




</script>

<template>
  <div class="dashboard-view">
    <Gamification
            :level="userLevel"
            :current-exp="currentExp"
            :exp-to-next-level="expToNextLevel"
        />

    <div class="day-detail" v-if="selectedDate">
      <h3>Habits for Today <span class="habit-date">{{ selectedDate }}</span></h3>
      <div v-if="habits.length === 0" class="empty-state">
        Add some habits to start tracking!
      </div>
      <div v-else class="day-habits-list">
        <div 
          v-for="habit in habits" 
          :key="habit.id" 
          class="relative-position day-habit-item day-habit-all-items shadow-1">

          <div class="habit-check-content relative-position" style="z-index: 1">
            <div class="checkbox" @click="toggleHabitDate(habit, selectedDate)" :class="{ checked: habit.completedDates.includes(selectedDate) }">
              <span v-if="habit.completedDates.includes(selectedDate)">✓</span>
            </div>
            <div class="habit-text relative-position" style="z-index: 1">
              <span class="habit-name">{{ habit.name }}</span>
              <span class="habit-description">{{ habit.description }}</span>
              <span class="habit-freq">{{ habit.frequency }}</span>
            </div>
          </div>
          <div>
            <q-btn @click="$router.push(`/edit-habit/${habit.id}`)" round label="Edit" color="orange-5" style="z-index: 1"></q-btn>
          </div>
          <div class="absolute-center fit habit-color" :style="{ backgroundColor: habit.color }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.day-habit-all-items {
  display: flex;
  justify-content: space-between;
}

.habit-date{
  color: gray;
  font-size: small;
  display: block;
  line-height: normal;
}

.day-detail {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.day-detail h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 1.2rem;
}

.habit-check-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.day-habits-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.day-habit-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 8px;
}

.checkbox {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 2px solid #d1d5db;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  color: #fff;
  transition: all 0.2s;
  cursor: pointer;
}

.checkbox.checked {
  background: #10b981;
  border-color: #10b981;
}

.checkbox span {
  width: inherit;
  text-align: center;
}

.habit-text {
  display: flex;
  flex-direction: column;
}

.habit-name {
  font-weight: 500;
}

.habit-description{
  color: #555555;
}

.habit-freq {
  font-size: 0.8rem;
  color: #6b7280;
}

.empty-state {
  color: #9ca3af;
  font-style: italic;
}
.habit-color {
  z-index: 0;
  opacity: 0.25;
  border-radius: 6px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .day-detail {
    padding: 16px;
    border-radius: 12px;
  }

  .day-detail h3 {
    font-size: 1rem;
    margin-bottom: 16px;
  }

  .day-habit-item {
    padding: 10px;
    gap: 12px;
  }

  .habit-check-content {
    gap: 12px;
  }

  .habit-name {
    font-size: 0.95rem;
  }

  .habit-description {
    font-size: 0.85rem;
  }

  .habit-freq {
    font-size: 0.75rem;
  }
}

@media (max-width: 480px) {
  .day-detail {
    padding: 12px;
  }

  .day-habit-all-items {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .habit-check-content {
    width: 100%;
  }

  .checkbox {
    width: 20px;
    height: 20px;
    font-size: 0.8rem;
  }
}
</style>

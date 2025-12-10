<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  habits: {
    type: Array,
    default: () => []
  }
});

const currentDate = ref(new Date());
const currentYear = computed(() => currentDate.value.getFullYear());
const currentMonth = computed(() => currentDate.value.getMonth());

const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const daysInMonth = computed(() => {
  return new Date(currentYear.value, currentMonth.value + 1, 0).getDate();
});

const firstDayOfMonth = computed(() => {
  return new Date(currentYear.value, currentMonth.value, 1).getDay();
});

const calendarDays = computed(() => {
  const days = [];
  // Previous month padding
  for (let i = 0; i < firstDayOfMonth.value; i++) {
    days.push({ date: null, isPadding: true });
  }
  // Current month days
  for (let i = 1; i <= daysInMonth.value; i++) {
    const dateStr = `${currentYear.value}-${String(currentMonth.value + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
    
    // Find habits completed on this date
    const completedHabits = props.habits.filter(habit => 
      habit.completedDates && habit.completedDates.includes(dateStr)
    );

    days.push({ 
      date: i, 
      fullDate: dateStr,
      isPadding: false,
      isToday: isToday(i),
      completedHabits: completedHabits
    });
  }
  return days;
});

const isToday = (day) => {
  const today = new Date();
  return day === today.getDate() && 
         currentMonth.value === today.getMonth() && 
         currentYear.value === today.getFullYear();
};

const prevMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1);
};

const nextMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1);
};

const emit = defineEmits(['select-date']);

const selectDate = (dayObj) => {
  if (dayObj.isPadding) return;
  emit('select-date', dayObj.fullDate);
};

</script>

<template>
  <div class="calendar-container">
    <div class="calendar-header">
      <button @click="prevMonth" class="nav-btn">&lt;</button>
      <h3>{{ monthNames[currentMonth] }} {{ currentYear }}</h3>
      <button @click="nextMonth" class="nav-btn">&gt;</button>
    </div>
    
    <div class="weekdays-grid">
      <div v-for="day in daysOfWeek" :key="day" class="weekday">{{ day }}</div>
    </div>

    <div class="days-grid">
      <div 
        v-for="(dayObj, index) in calendarDays" 
        :key="index"
        class="day-cell"
        :class="{ 
          'padding': dayObj.isPadding, 
          'today': dayObj.isToday
        }"
        @click="selectDate(dayObj)"
      >
        <span v-if="!dayObj.isPadding" class="day-number">{{ dayObj.date }}</span>
        
        <!-- Dots for completed habits -->
        <div v-if="!dayObj.isPadding && dayObj.completedHabits.length > 0" class="dots-container">
          <span 
            v-for="habit in dayObj.completedHabits" 
            :key="habit.id" 
            class="habit-dot"
            :style="{ backgroundColor: habit.color || '#4CAF50' }"
            :title="habit.name"
          ></span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calendar-container {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  padding: 24px;
  width: 100%;
  max-width: 600px; /* Increased width for better visibility */
  font-family: 'Inter', sans-serif;
  border: 1px solid #f0f0f0;
  margin: 0 auto;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.calendar-header h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
}

.nav-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: #888;
  padding: 5px 10px;
  border-radius: 8px;
  transition: background 0.2s;
}

.nav-btn:hover {
  background: #f5f5f5;
  color: #333;
}

.weekdays-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 10px;
  text-align: center;
}

.weekday {
  font-size: 0.85rem;
  font-weight: 500;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.days-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
}

.day-cell {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column; /* Stack number and dots */
  align-items: center;
  justify-content: flex-start; /* Align to top */
  padding-top: 8px;
  border-radius: 12px; /* Softer corners */
  cursor: pointer;
  font-size: 0.95rem;
  color: #444;
  transition: all 0.2s ease;
  position: relative;
  background-color: #fff;
}

.day-cell:hover:not(.padding) {
  background-color: #f8f9fa;
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.day-cell.padding {
  cursor: default;
  background: transparent;
}

.day-cell.today {
  border: 2px solid #6366f1; /* Indigo-500 */
  font-weight: 600;
  color: #6366f1;
}

.dots-container {
  display: flex;
  gap: 3px;
  margin-top: 4px;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 80%;
}

.habit-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  display: inline-block;
}

/* Responsive Design */
@media (max-width: 768px) {
  .calendar-container {
    padding: 16px;
    border-radius: 12px;
  }

  .calendar-header h3 {
    font-size: 1rem;
  }

  .nav-btn {
    font-size: 1rem;
    padding: 4px 8px;
  }

  .weekday {
    font-size: 0.75rem;
  }

  .day-cell {
    font-size: 0.85rem;
    padding-top: 6px;
  }

  .dots-container {
    gap: 2px;
    margin-top: 3px;
  }

  .habit-dot {
    width: 5px;
    height: 5px;
  }
}

@media (max-width: 480px) {
  .calendar-container {
    padding: 12px;
    max-width: 100%;
  }

  .calendar-header {
    margin-bottom: 12px;
  }

  .calendar-header h3 {
    font-size: 0.9rem;
  }

  .nav-btn {
    font-size: 0.9rem;
    padding: 3px 6px;
  }

  .weekday {
    font-size: 0.65rem;
  }

  .days-grid {
    gap: 4px;
  }

  .day-cell {
    font-size: 0.75rem;
    padding-top: 4px;
    border-radius: 8px;
  }

  .day-number {
    font-size: 0.75rem;
  }

  .dots-container {
    gap: 1px;
    margin-top: 2px;
  }

  .habit-dot {
    width: 4px;
    height: 4px;
  }
}
</style>

<template>
  <div>
    <h1>My Habit Tracker</h1>
    <AddHabitForm @habit-added="addHabitToList" />
    <!-- Display list of habits here -->
    <div v-for="habit in habits" :key="habit.id">
      <h3>{{ habit.name }}</h3>
      <p>{{ habit.description }}</p>
      <!-- Display tracking info -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AddHabitForm from './components/AddHabitForm.vue';

const habits = ref([]);

const addHabitToList = (habit) => {
  habits.value.push(habit);
};
</script>
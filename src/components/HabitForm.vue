<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  habit: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['save', 'cancel', 'delete']);

const formData = ref({
  name: '',
  description: '',
  frequency: 'daily',
  color: '#4CAF50',
  startDate: new Date().toISOString().slice(0, 10),
  completedDates: []
});

const resetForm = () => {
  formData.value = {
    name: '',
    description: '',
    frequency: 'daily',
    color: '#4CAF50',
    startDate: new Date().toISOString().slice(0, 10),
    completedDates: []
  };
};

// Watch for changes in the prop to update the form
watch(() => props.habit, (newHabit) => {
  if (newHabit && Object.keys(newHabit).length > 0) {
    formData.value = Object.assign({}, newHabit);
  } else {
    resetForm();
  }
}, { immediate: true, deep: true });

const handleSubmit = () => {
  if (formData.value.name.trim() === '') {
    alert('Habit name cannot be empty!');
    return;
  }
  emit('save', Object.assign({}, formData.value));
  if (!props.habit) {
    resetForm();
  }
};

const handleDelete = () => {
  if (confirm('Are you sure you want to delete this habit?')) {
    emit('delete', formData.value);
  }
};
</script>

<template>
  <form @submit.prevent="handleSubmit" class="habit-form">
    <h3>{{ habit ? 'Edit Habit' : 'Add New Habit' }}</h3>
    
    <div class="form-group">
      <label for="habitName">Habit Name:</label>
      <input type="text" id="habitName" v-model="formData.name" required>
    </div>

    <div class="form-group">
      <label for="habitDescription">Description (Optional):</label>
      <textarea id="habitDescription" v-model="formData.description"></textarea>
    </div>

    <div class="form-group">
      <label for="habitFrequency">Frequency:</label>
      <select id="habitFrequency" v-model="formData.frequency">
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
      </select>
    </div>

    <div class="form-group">
      <label for="habitColor">Color:</label>
      <input type="color" id="habitColor" v-model="formData.color">
    </div>

    <div class="button-group">
      <button type="submit" class="btn-primary">{{ habit ? 'Update Habit' : 'Add Habit' }}</button>
      <button v-if="habit" type="button" @click="$emit('cancel')" class="btn-secondary">Cancel</button>
      <button v-if="habit" type="button" @click="handleDelete" class="btn-danger">Delete</button>
    </div>
  </form>
</template>

<style scoped>
.habit-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.habit-form h3 {
  margin-top: 0;
  color: #333;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #555;
}

input[type="text"],
textarea,
select {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-family: inherit;
}

textarea {
  resize: vertical;
  min-height: 60px;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: opacity 0.2s;
}

button:hover {
  opacity: 0.9;
}

.btn-primary {
  background-color: #6366f1;
  color: white;
  flex: 1;
}

.btn-secondary {
  background-color: #e5e7eb;
  color: #374151;
}

.btn-danger {
  background-color: #ef4444;
  color: white;
}

/* Responsive Design */
@media (max-width: 768px) {
  .habit-form {
    padding: 16px;
    gap: 12px;
  }

  .habit-form h3 {
    font-size: 1.1rem;
  }

  label {
    font-size: 0.85rem;
  }

  input[type="text"],
  textarea,
  select {
    padding: 10px;
    font-size: 1rem;
  }

  button {
    padding: 10px 16px;
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .habit-form {
    padding: 12px;
    gap: 10px;
  }

  .habit-form h3 {
    font-size: 1rem;
  }

  .button-group {
    flex-direction: column;
    gap: 8px;
  }

  button {
    width: 100%;
    padding: 12px;
  }

  .btn-primary {
    order: -1;
  }
}
</style>


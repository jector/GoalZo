<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { HabitModel } from '@/models/HabitModel';
import HabitForm from '@/components/HabitForm.vue';

const route = useRoute();
const router = useRouter();
const habit = ref(null);
const isLoading = ref(false);

onMounted(async () => {
  if (route.params.id) {
    isLoading.value = true;
    try {
      habit.value = await HabitModel.getById(route.params.id);
    } catch (error) {
      console.error("Error fetching habit:", error);
    } finally {
      isLoading.value = false;
    }
  }
});

const handleSave = async (habitData) => {
  try {
    if (habitData.id) {
      await HabitModel.update(habitData.id, habitData);
    } else {
      await HabitModel.add(habitData);
    }
    router.push('/');
  } catch (error) {
    console.error("Error saving habit:", error);
  }
};

const handleDelete = async (habitData) => {
  try {
    await HabitModel.delete(habitData.id);
    router.push('/');
  } catch (error) {
    console.error("Error deleting habit:", error);
  }
};

const handleCancel = () => {
  router.push('/');
};
</script>

<template>
  <div class="habit-form-view">
    <div v-if="isLoading" class="loading">Loading...</div>
    <HabitForm 
      v-else
      :habit="habit"
      @save="handleSave"
      @delete="handleDelete"
      @cancel="handleCancel"
    />
  </div>
</template>

<style scoped>
.habit-form-view {
  max-width: 600px;
  margin: 40px auto;
  padding: 0 20px;
}

.loading {
  text-align: center;
  color: #666;
  padding: 40px;
}

/* Responsive Design */
@media (max-width: 768px) {
  .habit-form-view {
    margin: 20px auto;
    padding: 0 12px;
  }

  .loading {
    padding: 30px;
  }
}

@media (max-width: 480px) {
  .habit-form-view {
    margin: 12px auto;
    padding: 0 8px;
  }

  .loading {
    padding: 20px;
    font-size: 0.9rem;
  }
}
</style>

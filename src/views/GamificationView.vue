<script setup>
import { ref, computed, onMounted } from 'vue';
import { UserStatsModel } from '@/models/UserStatsModel';
import { HabitModel } from '@/models/HabitModel';

const userStats = ref({
  level: 1,
  currentExp: 0,
  totalPoints: 0,
  streak: 0
});

const habits = ref([]);
const loading = ref(true);

// Computed values
const nextLevelXp = computed(() => userStats.value.level * 100);
const progress = computed(() => userStats.value.currentExp / nextLevelXp.value);

// Calculate total habit completions
const totalCompletions = computed(() => {
  return habits.value.reduce((total, habit) => {
    return total + (habit.completedDates?.length || 0);
  }, 0);
});

// Calculate current streak
const calculateStreak = () => {
  if (habits.value.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Check backwards from today
  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split('T')[0];

    // Check if any habit was completed on this date
    const hasCompletion = habits.value.some(habit =>
        habit.completedDates?.includes(dateStr)
    );

    if (hasCompletion) {
      streak++;
    } else if (i > 0) {
      // If we're past today and find a gap, stop counting
      break;
    }
  }

  return streak;
};

// Badge definitions with unlock conditions
const allBadges = [
  {
    id: 1,
    name: 'First Step',
    icon: 'directions_walk',
    color: 'blue',
    description: 'Complete your first habit',
    unlocked: computed(() => totalCompletions.value >= 1)
  },
  {
    id: 2,
    name: 'Streak Starter',
    icon: 'local_fire_department',
    color: 'orange',
    description: 'Maintain a 3-day streak',
    unlocked: computed(() => userStats.value.streak >= 3)
  },
  {
    id: 3,
    name: 'Streak Master',
    icon: 'whatshot',
    color: 'red',
    description: 'Maintain a 7-day streak',
    unlocked: computed(() => userStats.value.streak >= 7)
  },
  {
    id: 4,
    name: 'Dedicated',
    icon: 'star',
    color: 'gold',
    description: 'Complete 25 habits',
    unlocked: computed(() => totalCompletions.value >= 25)
  },
  {
    id: 5,
    name: 'Habit Hero',
    icon: 'emoji_events',
    color: 'purple',
    description: 'Complete 50 habits',
    unlocked: computed(() => totalCompletions.value >= 50)
  },
  {
    id: 6,
    name: 'Level 5',
    icon: 'military_tech',
    color: 'teal',
    description: 'Reach Level 5',
    unlocked: computed(() => userStats.value.level >= 5)
  },
];

const unlockedBadges = computed(() => allBadges.filter(badge => badge.unlocked.value));
const lockedBadges = computed(() => allBadges.filter(badge => !badge.unlocked.value));

// Recent achievements based on actual progress
const recentAchievements = computed(() => {
  const achievements = [];

  if (userStats.value.level > 1) {
    achievements.push({
      id: 1,
      title: `Level ${userStats.value.level}!`,
      subtitle: `Reached Level ${userStats.value.level}`,
      icon: 'arrow_upward',
      color: 'primary'
    });
  }

  if (userStats.value.streak >= 7) {
    achievements.push({
      id: 2,
      title: 'Week Streak!',
      subtitle: `${userStats.value.streak} days in a row`,
      icon: 'local_fire_department',
      color: 'orange'
    });
  }

  if (totalCompletions.value >= 10) {
    achievements.push({
      id: 3,
      title: 'Milestone Reached',
      subtitle: `${totalCompletions.value} habits completed`,
      icon: 'check_circle',
      color: 'positive'
    });
  }

  return achievements;
});

// Load data on mount
onMounted(async () => {
  try {
    loading.value = true;

    // Load user stats
    const stats = await UserStatsModel.getStats();
    userStats.value = stats;

    // Load habits to calculate streak
    habits.value = await HabitModel.getAll();

    // Calculate and update streak
    const currentStreak = calculateStreak();
    if (currentStreak !== userStats.value.streak) {
      userStats.value.streak = currentStreak;
      await UserStatsModel.saveStats(userStats.value);
    }

  } catch (error) {
    console.error('Error loading gamification data:', error);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="q-pa-md gamification-container">
    <!-- Loading State -->
    <div v-if="loading" class="text-center q-pa-xl">
      <q-spinner color="primary" size="50px" />
      <div class="q-mt-md text-grey-7">Loading your progress...</div>
    </div>

    <div v-else>
      <!-- Header Section -->
      <div class="row q-col-gutter-md q-mb-lg">
        <div class="col-12 col-md-8">
          <q-card class="my-card bg-primary text-white">
            <q-card-section>
              <div class="text-h4 text-weight-bold">Level {{ userStats.level }}</div>
              <div class="text-subtitle2">Keep pushing to reach the next level!</div>
            </q-card-section>

            <q-card-section>
              <div class="row items-center justify-between q-mb-sm">
                <span>XP Progress</span>
                <span>{{ userStats.currentExp }} / {{ nextLevelXp }} XP</span>
              </div>
              <q-linear-progress :value="progress" color="secondary" track-color="blue-4" size="15px" rounded class="q-mb-sm" />
            </q-card-section>

            <q-card-section class="row q-col-gutter-sm">
              <div class="col-6">
                <div class="text-caption">Total Points</div>
                <div class="text-h6">{{ userStats.totalPoints }}</div>
              </div>
              <div class="col-6">
                <div class="text-caption">Total Completions</div>
                <div class="text-h6">{{ totalCompletions }}</div>
              </div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-md-4">
          <q-card class="my-card fit flex flex-center column bg-grey-2">
            <q-card-section class="text-center">
              <q-avatar size="80px" color="orange" text-color="white" icon="local_fire_department" />
              <div class="text-h5 q-mt-md text-weight-bold">{{ userStats.streak }} Days</div>
              <div class="text-caption text-grey-8">Current Streak</div>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- Badges Section -->
      <div class="q-mb-xl">
        <div class="text-h5 q-mb-md text-weight-bold text-grey-9">
          Your Badges ({{ unlockedBadges.length }}/{{ allBadges.length }})
        </div>

        <!-- Unlocked Badges -->
        <div v-if="unlockedBadges.length > 0" class="q-mb-md">
          <div class="text-subtitle2 text-grey-7 q-mb-sm">Unlocked</div>
          <div class="row q-col-gutter-md">
            <div v-for="badge in unlockedBadges" :key="badge.id" class="col-6 col-sm-4 col-md-3">
              <q-card class="badge-card text-center q-pa-sm" flat bordered>
                <q-card-section>
                  <q-avatar size="60px" :color="badge.color" text-color="white" :icon="badge.icon" class="shadow-3" />
                  <div class="text-subtitle1 q-mt-sm text-weight-bold">{{ badge.name }}</div>
                  <div class="text-caption text-grey-6">{{ badge.description }}</div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>

        <!-- Locked Badges -->
        <div v-if="lockedBadges.length > 0">
          <div class="text-subtitle2 text-grey-7 q-mb-sm">Locked</div>
          <div class="row q-col-gutter-md">
            <div v-for="badge in lockedBadges" :key="badge.id" class="col-6 col-sm-4 col-md-3">
              <q-card class="badge-card locked text-center q-pa-sm" flat bordered>
                <q-card-section>
                  <q-avatar size="60px" color="grey-4" text-color="grey-6" icon="lock" class="shadow-1" />
                  <div class="text-subtitle1 q-mt-sm text-weight-bold text-grey-6">{{ badge.name }}</div>
                  <div class="text-caption text-grey-5">{{ badge.description }}</div>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div v-if="recentAchievements.length > 0">
        <div class="text-h5 q-mb-md text-weight-bold text-grey-9">Recent Achievements</div>
        <q-list bordered padding class="rounded-borders bg-white">
          <q-item v-for="achievement in recentAchievements" :key="achievement.id">
            <q-item-section avatar>
              <q-avatar :icon="achievement.icon" :color="achievement.color" text-color="white" />
            </q-item-section>

            <q-item-section>
              <q-item-label class="text-weight-medium">{{ achievement.title }}</q-item-label>
              <q-item-label caption>{{ achievement.subtitle }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center q-pa-xl bg-grey-2 rounded-borders">
        <q-icon name="emoji_events" size="64px" color="grey-5" />
        <div class="text-h6 q-mt-md text-grey-7">Start completing habits to unlock achievements!</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gamification-container {
  max-width: 1200px;
  margin: 0 auto;
}

.badge-card {
  transition: transform 0.2s;
  height: 100%;
}

.badge-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.badge-card.locked {
  opacity: 0.6;
}

.badge-card.locked:hover {
  transform: translateY(-2px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

/* Responsive Design */
@media (max-width: 768px) {
  .gamification-container {
    padding: 12px;
  }

  .text-h4 {
    font-size: 1.5rem !important;
  }

  .text-h5 {
    font-size: 1.25rem !important;
  }

  .text-h6 {
    font-size: 1rem !important;
  }

  .badge-card {
    padding: 8px;
  }
}

@media (max-width: 480px) {
  .gamification-container {
    padding: 8px;
  }

  .text-h4 {
    font-size: 1.25rem !important;
  }

  .text-h5 {
    font-size: 1.1rem !important;
  }

  .text-h6 {
    font-size: 0.9rem !important;
  }

  .text-subtitle1 {
    font-size: 0.9rem !important;
  }

  .text-subtitle2 {
    font-size: 0.85rem !important;
  }

  .text-caption {
    font-size: 0.75rem !important;
  }
}
</style>

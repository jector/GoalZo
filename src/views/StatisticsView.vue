<script setup>
import { ref, computed, onMounted } from 'vue'
import { UserStatsModel } from '@/models/UserStatsModel'
import { HabitModel } from '@/models/HabitModel'

const userStats = ref({
  level: 1,
  currentExp: 0,
  totalPoints: 0,
  streak: 0
})

const habits = ref([])
const loading = ref(true)

// Calculate total completions
const totalCompletions = computed(() => {
  return habits.value.reduce((total, habit) => {
    return total + (habit.completedDates?.length || 0)
  }, 0)
})

// Calculate completion rate
const completionRate = computed(() => {
  if (habits.value.length === 0) return 0
  const totalPossible = habits.value.length * 30 // Last 30 days
  return Math.round((totalCompletions.value / totalPossible) * 100)
})

// Load data
onMounted(async () => {
  try {
    loading.value = true
    userStats.value = await UserStatsModel.getStats()
    habits.value = await HabitModel.getAll()
  } catch (error) {
    console.error('Error loading statistics:', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="statistics-container">
    <!-- Loading State -->
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading your statistics...</p>
    </div>

    <!-- Main Content -->
    <div v-else class="content">
      <!-- Stats Overview Cards -->
      <div class="stats-grid">
        <div class="stat-card gradient-purple">
          <div class="stat-icon">🎯</div>
          <div class="stat-info">
            <h3>{{ userStats.level }}</h3>
            <p>Current Level</p>
          </div>
        </div>

        <div class="stat-card gradient-orange">
          <div class="stat-icon">🔥</div>
          <div class="stat-info">
            <h3>{{ userStats.streak }}</h3>
            <p>Day Streak</p>
          </div>
        </div>

        <div class="stat-card gradient-green">
          <div class="stat-icon">✅</div>
          <div class="stat-info">
            <h3>{{ totalCompletions }}</h3>
            <p>Total Completions</p>
          </div>
        </div>

        <div class="stat-card gradient-blue">
          <div class="stat-icon">⭐</div>
          <div class="stat-info">
            <h3>{{ userStats.totalPoints }}</h3>
            <p>Total Points</p>
          </div>
        </div>
      </div>

      <!-- Insights Section -->
      <div class="insights-section">
        <h2 class="insights-title">Insights</h2>
        <div class="insights-grid">
          <div class="insight-card">
            <div class="insight-icon">🎉</div>
            <h3>Keep It Up!</h3>
            <p>You're on a {{ userStats.streak }}-day streak. That's amazing progress!</p>
          </div>
          <div class="insight-card">
            <div class="insight-icon">📊</div>
            <h3>Completion Rate</h3>
            <p>Your {{ completionRate }}% completion rate shows great consistency.</p>
          </div>
          <div class="insight-card">
            <div class="insight-icon">🚀</div>
            <h3>Level Progress</h3>
            <p>{{ userStats.currentExp }} XP until Level {{ userStats.level + 1 }}. Keep going!</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.statistics-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
}

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 1rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(99, 102, 241, 0.1);
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-state p {
  color: #6b7280;
  font-size: 1.1rem;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
  animation: fadeInUp 0.6s ease 0.2s both;
}

.stat-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(249, 250, 251, 0.9));
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.1;
  transition: opacity 0.3s ease;
}

.stat-card.gradient-purple::before {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
}

.stat-card.gradient-orange::before {
  background: linear-gradient(135deg, #f97316, #fb923c);
}

.stat-card.gradient-green::before {
  background: linear-gradient(135deg, #22c55e, #4ade80);
}

.stat-card.gradient-blue::before {
  background: linear-gradient(135deg, #3b82f6, #60a5fa);
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.stat-card:hover::before {
  opacity: 0.15;
}

.stat-icon {
  font-size: 3rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
}

.stat-info h3 {
  font-size: 2.5rem;
  font-weight: 800;
  color: #1f2937;
  margin: 0;
  line-height: 1;
}

.stat-info p {
  font-size: 0.95rem;
  color: #6b7280;
  margin: 0.5rem 0 0;
  font-weight: 500;
}

/* Insights Section */
.insights-section {
  animation: fadeInUp 0.6s ease 0.4s both;
}

.insights-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 1.5rem;
}

.insights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.insight-card {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(139, 92, 246, 0.05));
  border: 2px solid rgba(99, 102, 241, 0.1);
  border-radius: 1.25rem;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
}

.insight-card:hover {
  transform: translateY(-5px);
  border-color: rgba(99, 102, 241, 0.3);
  box-shadow: 0 10px 25px rgba(99, 102, 241, 0.15);
}

.insight-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.insight-card h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.75rem;
}

.insight-card p {
  font-size: 1rem;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .statistics-container {
    padding: 1.5rem;
  }

  .stats-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .stat-icon {
    font-size: 2.5rem;
  }

  .stat-info h3 {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .statistics-container {
    padding: 1rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 1.25rem;
  }

  .insights-grid {
    grid-template-columns: 1fr;
  }
}
</style>

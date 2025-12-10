<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <!-- Mobile Menu Overlay -->
  <div
      class="menu-overlay"
      :class="{ active: isMenuOpen }"
      @click="closeMenu"
  ></div>
  <nav class="navigation-container">
    <div class="nav-content">
      <!-- Brand Logo -->
      <div class="brand">
        <RouterLink to="/" >
          <span class="logo-icon">🎯</span>
          <span class="logo-text">Goalzo</span>
        </RouterLink>
      </div>
      
      <!-- Desktop Navigation Links -->
      <div class="nav-links desktop-nav">
        <RouterLink to="/" class="nav-item">
          <span class="icon">📊</span>
          <span class="label">Habits</span>
        </RouterLink>
        <RouterLink to="/calendar" class="nav-item">
          <span class="icon">📅</span>
          <span class="label">Calendar</span>
        </RouterLink>
        <RouterLink to="/gamification" class="nav-item">
          <span class="icon">🏆</span>
          <span class="label">Your Goals</span>
        </RouterLink>
        <RouterLink to="/statistics" class="nav-item">
          <span class="icon">📈</span>
          <span class="label">Statistics</span>
        </RouterLink>
        <RouterLink to="/add-habit" class="nav-item">
          <span class="icon">➕</span>
          <span class="label">Add Habit</span>
        </RouterLink>
      </div>

      <!-- Right Side: User Profile & Hamburger -->
      <div class="nav-right">
        <div class="user-profile desktop-only">
          <div class="avatar">HV</div>
        </div>

        <!-- Hamburger Menu Button -->
        <button 
          class="hamburger-btn" 
          @click="toggleMenu"
          :class="{ active: isMenuOpen }"
          aria-label="Toggle menu"
          aria-expanded="isMenuOpen"
        >
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
          <span class="hamburger-line"></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div
      class="menu-overlay"
      :class="{ active: isMenuOpen }"
      @click="closeMenu"
    ></div>

    <!-- Mobile Slide-out Menu -->
    <div class="mobile-menu" :class="{ active: isMenuOpen }">
      <div class="mobile-menu-header">
        <div class="brand">
          <span class="logo-icon">🎯</span>
          <span class="logo-text">Goalzo</span>
        </div>

      </div>

      <div class="mobile-user-profile">
        <div class="avatar-large">HV</div>
        <div class="user-info">
          <h3>Welcome back!</h3>
          <p>Keep crushing your goals 💪</p>
        </div>
      </div>

      <div class="mobile-nav-links">
        <RouterLink to="/" class="mobile-nav-item" @click="closeMenu">
          <span class="icon">📊</span>
          <span class="label">Habits</span>
          <span class="arrow">→</span>
        </RouterLink>
        <RouterLink to="/calendar" class="mobile-nav-item" @click="closeMenu">
          <span class="icon">📅</span>
          <span class="label">Calendar</span>
          <span class="arrow">→</span>
        </RouterLink>
        <RouterLink to="/gamification" class="mobile-nav-item" @click="closeMenu">
          <span class="icon">🏆</span>
          <span class="label">Your Goals</span>
          <span class="arrow">→</span>
        </RouterLink>
        <RouterLink to="/statistics" class="mobile-nav-item" @click="closeMenu">
          <span class="icon">📈</span>
          <span class="label">Statistics</span>
          <span class="arrow">→</span>
        </RouterLink>
        <RouterLink to="/add-habit" class="mobile-nav-item" @click="closeMenu">
          <span class="icon">➕</span>
          <span class="label">Add New Habit</span>
          <span class="arrow">→</span>
        </RouterLink>
      </div>

      <div class="mobile-menu-footer">
        <p>Made with ❤️ by Hector</p>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* ===== Navigation Container ===== */
.navigation-container {
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 1rem 0;
  margin-bottom: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* ===== Brand Logo ===== */
.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.5rem;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.brand:hover {
  transform: scale(1.02);
}

.brand a {
  text-decoration: none;
}

.logo-icon {
  font-size: 1.8rem;
  filter: drop-shadow(0 2px 4px rgba(99, 102, 241, 0.3));
}

.logo-text {
  background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}

@keyframes gradient-shift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* ===== Desktop Navigation ===== */
.nav-links {
  display: flex;
  gap: 0.5rem;
  background: linear-gradient(135deg, rgba(243, 244, 246, 0.8), rgba(229, 231, 235, 0.8));
  padding: 0.5rem;
  border-radius: 1rem;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.05);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #6b7280;
  padding: 0.6rem 1.2rem;
  border-radius: 0.75rem;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.nav-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.nav-item:hover::before {
  opacity: 1;
}

.nav-item:hover {
  color: #1f2937;
  background-color: rgba(255, 255, 255, 0.7);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.nav-item .icon {
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.nav-item:hover .icon {
  transform: scale(1.2) rotate(5deg);
}

.nav-item.router-link-active {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
  transform: translateY(-2px);
}

.nav-item.router-link-active::before {
  opacity: 0;
}

/* ===== Right Side Navigation ===== */
.nav-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-profile {
  display: flex;
  align-items: center;
}

.avatar {
  width: 42px;
  height: 42px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3);
}

.avatar:hover {
  transform: scale(1.1) rotate(5deg);
  box-shadow: 0 6px 12px rgba(99, 102, 241, 0.4);
}

/* ===== Hamburger Button ===== */
.hamburger-btn {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 32px;
  height: 32px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
  transition: transform 0.3s ease;
}

.hamburger-btn:hover {
  transform: scale(1.1);
}

.hamburger-line {
  width: 100%;
  height: 3px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 10px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center;
}

.hamburger-btn.active .hamburger-line:nth-child(1) {
  transform: translateY(9px) rotate(45deg);
}

.hamburger-btn.active .hamburger-line:nth-child(2) {
  opacity: 0;
  transform: translateX(-20px);
}

.hamburger-btn.active .hamburger-line:nth-child(3) {
  transform: translateY(-9px) rotate(-45deg);
}

/* ===== Mobile Menu Overlay ===== */
.menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
  z-index: 998;
}

.menu-overlay.active {
  opacity: 1;
  visibility: visible;
}

/* ===== Mobile Slide-out Menu ===== */
.mobile-menu {
  position: fixed;
  top: 0;
  right: -100%;
  width: 85%;
  max-width: 400px;
  height: 100vh;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(249, 250, 251, 0.95));
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
  transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 999;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mobile-menu.active {
  right: 0;
}

.mobile-menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid rgba(99, 102, 241, 0.1);
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(139, 92, 246, 0.05));
}

/* ===== Mobile User Profile ===== */
.mobile-user-profile {
  padding: 2rem 1.5rem;
  text-align: center;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(139, 92, 246, 0.08));
  border-bottom: 1px solid rgba(99, 102, 241, 0.1);
}

.avatar-large {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.8rem;
  margin: 0 auto 1rem;
  box-shadow: 0 8px 16px rgba(99, 102, 241, 0.3);
  animation: pulse-avatar 2s ease-in-out infinite;
}

@keyframes pulse-avatar {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.user-info h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem;
}

.user-info p {
  font-size: 0.95rem;
  color: #6b7280;
  margin: 0;
}

/* ===== Mobile Navigation Links ===== */
.mobile-nav-links {
  flex: 1;
  padding: 1rem 0;
}

.mobile-nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem 1.5rem;
  text-decoration: none;
  color: #4b5563;
  font-weight: 500;
  font-size: 1.05rem;
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
  position: relative;
  overflow: hidden;
}

.mobile-nav-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, rgba(99, 102, 241, 0.1), transparent);
  transition: width 0.3s ease;
}

.mobile-nav-item:hover::before,
.mobile-nav-item.router-link-active::before {
  width: 100%;
}

.mobile-nav-item:hover {
  background: rgba(99, 102, 241, 0.05);
  border-left-color: #6366f1;
  padding-left: 2rem;
}

.mobile-nav-item.router-link-active {
  background: linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.05));
  border-left-color: #6366f1;
  color: #6366f1;
  font-weight: 600;
}

.mobile-nav-item .icon {
  font-size: 1.5rem;
  transition: transform 0.3s ease;
}

.mobile-nav-item:hover .icon {
  transform: scale(1.2) rotate(10deg);
}

.mobile-nav-item .arrow {
  margin-left: auto;
  font-size: 1.2rem;
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
}

.mobile-nav-item:hover .arrow,
.mobile-nav-item.router-link-active .arrow {
  opacity: 1;
  transform: translateX(0);
}

/* ===== Mobile Menu Footer ===== */
.mobile-menu-footer {
  padding: 1.5rem;
  text-align: center;
  border-top: 1px solid rgba(99, 102, 241, 0.1);
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.03), rgba(139, 92, 246, 0.03));
}

.mobile-menu-footer p {
  margin: 0;
  color: #9ca3af;
  font-size: 0.9rem;
}

/* ===== Responsive Breakpoints ===== */
@media (max-width: 968px) {
  .desktop-nav {
    display: none;
  }

  .hamburger-btn {
    display: flex;
  }

  .desktop-only {
    display: none;
  }
}

@media (min-width: 969px) {
  .mobile-menu,
  .menu-overlay {
    display: none;
  }
}

@media (max-width: 768px) {
  .navigation-container {
    padding: 0.75rem 0;
    margin-bottom: 1rem;
  }

  .nav-content {
    padding: 0 16px;
  }

  .brand {
    font-size: 1.3rem;
  }

  .logo-icon {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .navigation-container {
    padding: 0.6rem 0;
  }

  .nav-content {
    padding: 0 12px;
  }

  .brand {
    font-size: 1.2rem;
  }

  .logo-icon {
    font-size: 1.3rem;
  }

  .mobile-menu {
    width: 90%;
  }

  .hamburger-btn {
    width: 28px;
    height: 28px;
  }

  .hamburger-line {
    height: 2.5px;
  }
}
</style>

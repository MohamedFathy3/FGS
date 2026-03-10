<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  data: TopMenu[]
  sticky: boolean
  isMobileMenuOpen?: boolean
}>()

const emit = defineEmits<{
  (e: 'toggleMobileMenu'): void
}>()

const menuRef = ref<HTMLElement | null>(null)

// Handle click outside
const handleClickOutside = (event: MouseEvent) => {
  if (!props.isMobileMenuOpen) return // لو المنيو مقفول متعملش حاجة
  
  if (menuRef.value && !menuRef.value.contains(event.target as Node)) {
    emit('toggleMobileMenu')
  }
}

// Lifecycle hooks
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.body.classList.remove('menu-open')
})

// منع scroll الصفحة عند فتح المنيو
watch(() => props.isMobileMenuOpen, (newValue) => {
  if (newValue) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <header
    class="w-full transition-all duration-300 z-50"
    :class="[
      sticky ? 'fixed top-0 bg-white shadow-lg' : 'absolute top-0 bg-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Desktop Header -->
      <div class="hidden md:flex items-center justify-between gap-5 py-4">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <ApplicationLogo :sticky="sticky" />
        </div>

        <!-- Navigation -->
        <nav class="flex-1 flex justify-center">
          <ul
            class="flex items-center gap-6 lg:gap-8 font-medium"
            :class="!sticky ? 'text-white' : 'text-gray-800'"
          >
            <li
              v-for="item in data"
              :key="item.id"
            >
              <NuxtLink
                :href="item.link"
                class="hover:text-green-500 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                :class="[
                  sticky ? 'text-gray-800 hover:text-green-600' : 'text-white hover:text-green-400'
                ]"
              >
                {{ item.name }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Email -->
        <div
          class="flex-shrink-0 font-medium text-sm lg:text-base"
          :class="!sticky ? 'text-white' : 'text-gray-800'"
        >
          {{ useSettingValue('app_email') }}
        </div>
      </div>

      <!-- Mobile Header -->
      <div class="flex md:hidden items-center justify-between py-3">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <ApplicationLogo :sticky="sticky" />
        </div>

        <!-- Menu Button -->
        <button
          class="p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
          :class="sticky ? 'text-gray-800' : 'text-white'"
          @click.stop="emit('toggleMobileMenu')"
          aria-label="Toggle menu"
        >
          <!-- Hamburger Icon -->
          <svg
            v-if="!isMobileMenuOpen"
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <!-- Close Icon -->
          <svg
            v-else
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu Drawer -->
      <transition name="slide">
        <div
          v-if="isMobileMenuOpen"
          ref="menuRef"
          class="fixed top-0 left-0 h-full w-64 bg-white shadow-2xl z-[100] md:hidden overflow-y-auto"
        >
          <!-- Mobile Menu Header -->
          <div class="flex items-center justify-between p-4 border-b border-gray-200">
            <ApplicationLogo :sticky="true" />
            <button
              class="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
              @click.stop="emit('toggleMobileMenu')"
              aria-label="Close menu"
            >
              <svg
                class="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <!-- Mobile Navigation -->
          <nav class="p-4">
            <ul class="space-y-2">
              <li
                v-for="item in data"
                :key="item.id"
              >
                <NuxtLink
                  :href="item.link"
                  class="flex items-center py-3 px-4 text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-all duration-200 font-medium"
                  @click="emit('toggleMobileMenu')"
                >
                  {{ item.name }}
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <!-- Mobile Email -->
          <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
            <div class="flex items-center gap-3 text-sm text-gray-600">
              <svg
                class="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span class="truncate">{{ useSettingValue('app_email') }}</span>
            </div>
          </div>
        </div>
      </transition>

      <!-- Overlay for mobile menu -->
      <transition name="fade">
        <div
          v-if="isMobileMenuOpen"
          class="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-[90] md:hidden"
          @click="emit('toggleMobileMenu')"
          aria-label="Close menu overlay"
        />
      </transition>
    </div>
  </header>
</template>

<style scoped>
/* Slide animation for menu */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}

.slide-enter-to,
.slide-leave-from {
  transform: translateX(0);
}

/* Fade animation for overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

/* Hide scrollbar for mobile menu */
.overflow-y-auto {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.overflow-y-auto::-webkit-scrollbar {
  display: none;
}

/* Ensure proper touch targets on mobile */
@media (max-width: 768px) {
  button,
  [role="button"],
  .cursor-pointer {
    min-height: 44px;
    min-width: 44px;
  }
}
</style>
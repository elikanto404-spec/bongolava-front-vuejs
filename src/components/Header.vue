<script setup>
import { ref } from 'vue'
import { 
  Menu, X, Search, Bell, Globe, 
  Briefcase, Users, Calendar, LayoutDashboard, 
  ChevronDown, Moon, Sun
} from 'lucide-vue-next'

// --- Variables UI simples ---
const isOpen = ref(false)
const scrolled = ref(false)
const isDarkMode = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  document.documentElement.classList.toggle('dark')
}

// --- Écouteur pour l'effet sticky (CSS uniquement) ---
// (On pourrait aussi faire avec CSS : fixed + backdrop-blur)
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-[100] transition-all duration-300',
      scrolled 
        ? 'bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-100/50 py-2' 
        : 'bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-100 py-3'
    ]"
    @scroll.passive="scrolled = window.scrollY > 20"
  >
    <div class="max-w-[1600px] mx-auto px-4 sm:px-6">
      <nav class="flex justify-between items-center gap-4">
        <!-- Logo -->
        <a href="/" class="flex items-center gap-3 md:gap-4 shrink-0 group">
          <div class="relative w-10 h-10 md:w-12 md:h-12 rounded-2xl overflow-hidden shadow-md bg-white">
            <img src="/logo.jpg" alt="Ministère Jeunesse Sports" class="object-cover w-full h-full" />
          </div>

          <!-- Titre Desktop -->
          <div class="hidden lg:block">
            <div class="font-black text-gray-900 uppercase leading-tight">
              <span class="text-lg md:text-xl tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">DIRECTION RÉGIONALE</span>
              <span class="text-gray-800 font-bold text-sm ml-2">DE LA JEUNESSE ET DES SPORTS</span>
            </div>
            <div class="text-[9px] font-semibold text-gray-500 flex items-center gap-2 mt-0.5">
              <Globe :size="10" class="text-green-500" />
              <span>🇲🇬 Plateforme d'emploi officielle - Région Bongolava</span>
              <span class="text-green-600 font-bold">| #1 2026</span>
            </div>
          </div>

          <!-- Titre Mobile -->
          <div class="block md:hidden">
            <div class="font-black text-gray-900 uppercase leading-tight">
              <span class="text-[10px] tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">DIRECTION RÉGIONALE</span>
            </div>
            <div class="text-[7px] font-bold text-gray-600">de la Jeunesse & Sports</div>
            <div class="text-[5px] text-gray-400 mt-0.5 font-semibold">#1 Bongolava</div>
          </div>
        </a>

        <!-- Barre de recherche (conditionnelle) -->
        <div v-if="scrolled" class="hidden lg:flex flex-1 max-w-md">
          <div class="relative w-full group">
            <Search :size="15" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-green-500 transition" />
            <input 
              type="text" 
              placeholder="Métier, secteur, mot-clé..."
              class="w-full pl-9 pr-3 py-1.5 bg-gray-100/80 backdrop-blur-sm border border-gray-200 rounded-full text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <!-- Navigation (Design uniquement) -->
        <div class="hidden lg:flex items-center gap-1">
          <a href="/" class="relative px-3 py-1.5 text-sm font-semibold tracking-wide text-green-600 transition-all duration-200">
            Accueil
            <span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-green-500 rounded-full" />
          </a>
          <a href="/jobs" class="relative px-3 py-1.5 text-sm font-semibold tracking-wide text-gray-700 hover:text-green-500 transition-all duration-200">
            Jobs
            <span class="absolute -top-1 -right-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-md leading-none">12</span>
          </a>
          <a href="/profils" class="relative px-3 py-1.5 text-sm font-semibold tracking-wide text-gray-700 hover:text-green-500 transition-all duration-200">Profils</a>
          <a href="/evenements" class="relative px-3 py-1.5 text-sm font-semibold tracking-wide text-gray-700 hover:text-green-500 transition-all duration-200">Événements</a>
        </div>

        <!-- Actions (Design uniquement) -->
        <div class="flex items-center gap-2">
          <!-- Dark mode -->
          <button @click="toggleDarkMode" class="hidden md:flex p-2 text-gray-600 hover:text-green-600 hover:bg-gray-100 rounded-full transition">
            <Moon :size="18" />
          </button>

          <!-- Connexion / Inscription -->
          <div class="flex items-center gap-2">
            <a href="/login" class="hidden sm:block text-sm font-semibold text-gray-600 hover:text-green-600 px-2 py-1 transition">Connexion</a>
            <a href="/register">
              <button class="bg-gradient-to-r from-green-500 to-green-700 text-white px-4 py-1.5 rounded-full font-semibold text-xs shadow-md hover:shadow-lg transition">
                Inscription
              </button>
            </a>
          </div>

          <!-- Bouton menu mobile -->
          <button @click="toggleMenu" class="lg:hidden relative w-9 h-9 rounded-full bg-gradient-to-r from-green-600 to-blue-500 text-white shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center">
            <Menu v-if="!isOpen" :size="18" />
            <X v-else :size="18" />
            <span v-if="!isOpen" class="absolute -top-0.5 -right-0.5 w-2 h-2 bg-orange-500 rounded-full animate-pulse shadow-md" />
          </button>
        </div>
      </nav>
    </div>
  </header>

  <!-- Mobile Menu (Overlay) -->
  <div v-if="isOpen" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[105] lg:hidden" @click="toggleMenu"></div>

  <!-- Mobile Menu (Sidebar) -->
  <div v-if="isOpen" class="fixed top-0 right-0 h-full w-[85%] max-w-[360px] bg-white/90 backdrop-blur-xl shadow-2xl z-[110] lg:hidden overflow-y-auto transform transition-transform duration-300 translate-x-0">
    <div class="flex flex-col h-full pt-20 pb-6 px-5">
      <div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-200/50">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 relative rounded-xl overflow-hidden shadow-md bg-white">
            <img src="/logo.jpg" alt="Ministère" class="object-cover w-full h-full" />
          </div>
          <div>
            <span class="font-black text-gray-900 text-xs block leading-tight">
              <span class="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">MINISTÈRE</span>
            </span>
            <span class="text-[8px] font-bold text-gray-700 block">Jeunesse & Sports</span>
          </div>
        </div>
        <button @click="toggleMenu" class="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
          <X :size="16" />
        </button>
      </div>

      <div class="space-y-1">
        <a href="/" class="flex items-center justify-between p-3 rounded-xl font-semibold bg-gradient-to-r from-green-600 to-blue-500 text-white shadow-md transition-all duration-200">
          <div class="flex items-center gap-3">
            <LayoutDashboard :size="18" />
            <span class="text-sm">Accueil</span>
          </div>
          <ChevronDown :size="16" />
        </a>
        <a href="/jobs" class="flex items-center justify-between p-3 rounded-xl font-semibold text-gray-800 hover:bg-gray-100 transition-all duration-200">
          <div class="flex items-center gap-3">
            <Briefcase :size="18" />
            <span class="text-sm">Jobs</span>
            <span class="ml-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">12</span>
          </div>
          <ChevronDown :size="16" />
        </a>
        <a href="/profils" class="flex items-center justify-between p-3 rounded-xl font-semibold text-gray-800 hover:bg-gray-100 transition-all duration-200">
          <div class="flex items-center gap-3">
            <Users :size="18" />
            <span class="text-sm">Profils</span>
          </div>
          <ChevronDown :size="16" />
        </a>
        <a href="/evenements" class="flex items-center justify-between p-3 rounded-xl font-semibold text-gray-800 hover:bg-gray-100 transition-all duration-200">
          <div class="flex items-center gap-3">
            <Calendar :size="18" />
            <span class="text-sm">Événements</span>
          </div>
          <ChevronDown :size="16" />
        </a>
      </div>

      <div class="mt-auto pt-6 space-y-2">
        <a href="/login" @click="toggleMenu">
          <button class="w-full py-2.5 border border-green-600 text-green-600 rounded-xl font-semibold text-sm hover:bg-green-50 transition">
            Connexion
          </button>
        </a>
        <a href="/register" @click="toggleMenu">
          <button class="w-full py-2.5 bg-gradient-to-r from-green-600 to-blue-500 text-white rounded-xl font-semibold text-sm shadow-md">
            S'inscrire gratuitement
          </button>
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Pas de CSS supplémentaire nécessaire ici si Tailwind est utilisé */
</style>
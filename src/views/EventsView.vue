<script setup>
import { ref, computed } from 'vue'
import { 
  Calendar, MapPin, Clock, ArrowRight, 
  Search, Filter, Users2
} from 'lucide-vue-next'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

// --- Données statiques des événements (en attendant Drupal) ---
const events = [
  {
    id: 1,
    title: "Forum de l'emploi Bongolava 2026",
    type: "Salon",
    date: new Date(2026, 6, 15, 9, 0),
    end_date: new Date(2026, 6, 15, 17, 0),
    location: "Tsiroanomandidy",
    description: "Rencontrez les employeurs de la région, déposez votre CV et participez à des ateliers pratiques. Une occasion unique pour les demandeurs d'emploi.",
    capacity: 500,
    registered: 342
  },
  {
    id: 2,
    title: "Formation Techniques Agricoles",
    type: "Atelier",
    date: new Date(2026, 6, 22, 8, 30),
    end_date: new Date(2026, 6, 22, 16, 30),
    location: "Maintirano",
    description: "Apprenez les méthodes modernes de culture durable et d'élevage dans la région. Sessions pratiques sur le terrain.",
    capacity: 50,
    registered: 28
  },
  {
    id: 3,
    title: "Rencontre Startups & Innovation",
    type: "Conférence",
    date: new Date(2026, 7, 5, 14, 0),
    end_date: new Date(2026, 7, 5, 18, 0),
    location: "Tsiroanomandidy",
    description: "Échangez avec les porteurs de projets innovants et découvrez les opportunités digitales dans la région.",
    capacity: 200,
    registered: 156
  },
  {
    id: 4,
    title: "Atelier CV et Lettre de Motivation",
    type: "Atelier",
    date: new Date(2026, 7, 12, 9, 0),
    end_date: new Date(2026, 7, 12, 12, 0),
    location: "Bongolava",
    description: "Apprenez à rédiger un CV et une lettre de motivation qui sortent du lot. Conseils personnalisés.",
    capacity: 30,
    registered: 18
  }
]

// --- Filtres ---
const searchQuery = ref('')
const selectedType = ref('')

const eventTypes = ['Salon', 'Atelier', 'Conférence', 'Formation']

// --- Filtrage ---
const filteredEvents = computed(() => {
  return events.filter(event => {
    // Recherche texte
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      const match = event.title.toLowerCase().includes(q) || 
                    event.description.toLowerCase().includes(q)
      if (!match) return false
    }
    // Filtre type
    if (selectedType.value && event.type !== selectedType.value) return false
    return true
  })
})

// --- Utilitaires ---
const formatDate = (date) => {
  return date.toLocaleDateString('fr-FR', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  })
}

const formatTime = (date) => {
  return date.toLocaleTimeString('fr-FR', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
}

const getMonthShort = (date) => {
  return date.toLocaleString('fr', { month: 'short' }).toUpperCase()
}
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main class="flex-grow pt-20 pb-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div class="max-w-7xl mx-auto">
        <!-- En-tête -->
        <div class="mb-8">
          <h1 class="text-3xl md:text-4xl font-black text-gray-900">Événements</h1>
          <p class="text-gray-500 mt-2">{{ filteredEvents.length }} événement{{ filteredEvents.length > 1 ? 's' : '' }} à venir</p>
        </div>

        <!-- Barre de recherche + Filtres -->
        <div class="bg-white/80 backdrop-blur-sm rounded-xl shadow-md border border-gray-200 p-4 mb-8">
          <div class="flex flex-col md:flex-row gap-3">
            <div class="flex-1 flex items-center px-3 py-2 bg-gray-100 rounded-lg">
              <Search :size="18" class="text-gray-400 mr-2" />
              <input 
                v-model="searchQuery"
                type="text" 
                placeholder="Rechercher un événement..." 
                class="bg-transparent outline-none w-full text-gray-800 placeholder:text-gray-400 text-sm"
              />
            </div>
            <div class="flex flex-wrap gap-2">
              <select v-model="selectedType" class="px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Tous types</option>
                <option v-for="type in eventTypes" :key="type" :value="type">{{ type }}</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Résultats -->
        <div v-if="filteredEvents.length === 0" class="text-center py-16 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-200">
          <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar :size="32" class="text-gray-300" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">Aucun événement trouvé</h3>
          <p class="text-gray-500">Essayez de modifier vos filtres ou votre recherche.</p>
        </div>

        <!-- Grille des événements -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="event in filteredEvents" :key="event.id" class="group relative bg-white/70 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"></div>
            <div class="p-5">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex flex-col items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300">
                  <span class="text-xl font-bold">{{ event.date.getDate() }}</span>
                  <span class="text-[9px] font-bold uppercase">{{ getMonthShort(event.date) }}</span>
                </div>
                <div>
                  <span class="inline-block text-[10px] font-bold text-orange-700 uppercase bg-orange-50 px-2 py-0.5 rounded-full">{{ event.type }}</span>
                  <h3 class="font-bold text-gray-900 line-clamp-1 mt-1 group-hover:text-orange-600 transition text-base">{{ event.title }}</h3>
                </div>
              </div>
              <div class="space-y-1.5 text-xs text-gray-500 mb-3">
                <p class="flex items-center gap-1"><MapPin :size="12" class="text-orange-500" /> {{ event.location }}</p>
                <p class="flex items-center gap-1"><Clock :size="12" class="text-orange-500" /> {{ formatTime(event.date) }} - {{ formatTime(event.end_date) }}</p>
                <p class="flex items-center gap-1"><Users2 :size="12" class="text-orange-500" /> {{ event.registered }} / {{ event.capacity }} inscrits</p>
              </div>
              <p class="text-gray-600 text-xs line-clamp-2 mb-3 leading-relaxed">{{ event.description }}</p>
              <a :href="`/evenements/${event.id}`">
                <button class="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg text-xs font-bold hover:shadow-md transition-all duration-300 flex items-center justify-center gap-1 group/btn">
                  S'inscrire
                  <ArrowRight :size="12" class="group-hover/btn:translate-x-0.5 transition" />
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>
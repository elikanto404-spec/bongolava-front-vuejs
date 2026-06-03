<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  ArrowLeft, Calendar, MapPin, Clock, Users2, 
  CheckCircle2, Share2, Phone, Mail, ArrowRight
} from 'lucide-vue-next'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const router = useRouter()
const eventId = route.params.id

// --- Données simulées (en attendant Drupal) ---
const event = ref({
  id: eventId,
  title: "Forum de l'emploi Bongolava 2026",
  type: "Salon",
  date: new Date(2026, 6, 15, 9, 0),
  end_date: new Date(2026, 6, 15, 17, 0),
  location: "Tsiroanomandidy",
  description: "Rencontrez les employeurs de la région, déposez votre CV et participez à des ateliers pratiques. Une occasion unique pour les demandeurs d'emploi de la région Bongolava de se connecter directement avec les recruteurs locaux.",
  long_description: "Le Forum de l'emploi Bongolava 2026 est l'événement incontournable pour tous les chercheurs d'emploi de la région. Cette année, nous accueillons plus de 30 entreprises locales et régionales, couvrant tous les secteurs d'activité : agriculture, tourisme, industrie, services, informatique, etc.\n\nAu programme :\n- Conférences sur les tendances du marché de l'emploi\n- Ateliers de coaching pour les entretiens\n- Sessions de networking avec les recruteurs\n- Dépôt de CV en ligne et en physique\n\nVenez nombreux, n'oubliez pas vos CV !",
  capacity: 500,
  registered: 342,
  organizer: "Direction Régionale de la Jeunesse et des Sports",
  contact_email: "forum@bongolavajobs.mg",
  contact_phone: "+261 34 49 000 00",
  address: "Salle de conférence de la DRJS, Tsiroanomandidy",
  image: "/forum-bongolava.jpg"
})

const goBack = () => router.back()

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

const getAvailable = () => {
  return event.value.capacity - event.value.registered
}
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main class="flex-grow pt-20 pb-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div class="max-w-4xl mx-auto">
        <!-- Bouton retour -->
        <button @click="goBack" class="flex items-center gap-2 text-gray-500 hover:text-orange-600 transition mb-6 text-sm">
          <ArrowLeft :size="16" />
          Retour aux événements
        </button>

        <!-- Carte principale -->
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <!-- En-tête -->
          <div class="p-6 md:p-8 border-b border-gray-100">
            <div class="flex flex-col md:flex-row justify-between items-start gap-4">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-2">
                  <span class="inline-block text-[10px] font-bold text-orange-700 uppercase bg-orange-50 px-2 py-0.5 rounded-full">{{ event.type }}</span>
                  <span class="inline-block text-[10px] font-bold text-green-700 uppercase bg-green-50 px-2 py-0.5 rounded-full" v-if="getAvailable() > 0">Places disponibles</span>
                  <span class="inline-block text-[10px] font-bold text-red-700 uppercase bg-red-50 px-2 py-0.5 rounded-full" v-else>Complet</span>
                </div>
                <h1 class="text-2xl md:text-3xl font-black text-gray-900 mb-2">{{ event.title }}</h1>
                <div class="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
                  <span class="flex items-center gap-1"><Calendar :size="14" /> {{ formatDate(event.date) }}</span>
                  <span class="flex items-center gap-1"><Clock :size="14" /> {{ formatTime(event.date) }} - {{ formatTime(event.end_date) }}</span>
                  <span class="flex items-center gap-1"><MapPin :size="14" /> {{ event.location }}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-gray-500">
                  <Users2 :size="14" class="text-orange-500" />
                  <span>{{ event.registered }} inscrits sur {{ event.capacity }} places</span>
                </div>
              </div>
              <div class="flex gap-2">
                <button class="p-2.5 rounded-full border border-gray-200 hover:bg-gray-50 transition">
                  <Share2 :size="18" class="text-gray-400 hover:text-blue-500 transition" />
                </button>
              </div>
            </div>
          </div>

          <!-- Corps -->
          <div class="p-6 md:p-8 space-y-6">
            <!-- Description détaillée -->
            <div>
              <h3 class="font-bold text-gray-900 mb-2">À propos de l'événement</h3>
              <div class="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{{ event.long_description }}</div>
            </div>

            <!-- Organisateur -->
            <div class="mt-6 pt-6 border-t border-gray-100">
              <h3 class="font-bold text-gray-900 mb-3">Organisateur</h3>
              <div class="bg-gray-50 rounded-xl p-4">
                <p class="font-semibold text-gray-900">{{ event.organizer }}</p>
                <div class="flex flex-wrap gap-4 mt-2 text-sm">
                  <a :href="`tel:${event.contact_phone}`" class="flex items-center gap-1 text-gray-600 hover:text-orange-600 transition">
                    <Phone :size="14" /> {{ event.contact_phone }}
                  </a>
                  <a :href="`mailto:${event.contact_email}`" class="flex items-center gap-1 text-gray-600 hover:text-orange-600 transition">
                    <Mail :size="14" /> {{ event.contact_email }}
                  </a>
                </div>
                <p class="text-gray-500 text-xs mt-2 flex items-center gap-1">
                  <MapPin :size="12" /> {{ event.address }}
                </p>
              </div>
            </div>

            <!-- Bouton inscription -->
            <div class="pt-4">
              <a href="/login" class="block w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-center hover:shadow-lg transition-all">
                S'inscrire à cet événement
              </a>
              <p class="text-center text-xs text-gray-400 mt-2">Connectez-vous ou créez un compte pour vous inscrire</p>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>
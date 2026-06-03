<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  ArrowLeft, MapPin, Building2, Briefcase, Calendar, 
  Clock, Heart, CheckCircle2, Zap, Share2, 
  Phone, Mail, Globe, Send, Tag, Award
} from 'lucide-vue-next'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const router = useRouter()
const jobId = route.params.id

// --- Données simulées (remplacez par votre vrai backend) ---
const job = ref({
  id: jobId,
  title: "Ingénieur Agronome",
  company: "Ferme de Bongolava",
  location: "Tsiroanomandidy",
  type: "CDI",
  salary: "1 200 000 Ar",
  urgent: true,
  remote: false,
  description: "Nous recherchons un ingénieur agronome passionné pour rejoindre notre équipe à Tsiroanomandidy. Vous serez responsable de la supervision des cultures, de l'optimisation des rendements et de la formation des agriculteurs locaux aux techniques durables.",
  responsibilities: [
    "Superviser les opérations de culture sur l'ensemble des parcelles",
    "Optimiser les rendements par des techniques agricoles innovantes",
    "Former et encadrer les équipes locales sur les bonnes pratiques",
    "Gérer les stocks de semences et d'intrants",
    "Établir des rapports de suivi technique pour la direction"
  ],
  requirements: [
    "Diplôme en agronomie ou domaine connexe",
    "Minimum 3 ans d'expérience en agriculture",
    "Maîtrise des techniques de culture durable",
    "Excellent relationnel et capacité à former",
    "Permis de conduire obligatoire"
  ],
  tags: ["Agriculture", "Élevage", "Durable"],
  created_at: "2026-01-15",
  recruiter: {
    name: "Jean Rakoto",
    organization: "Ferme de Bongolava",
    email: "recrutement@fermebongolava.mg",
    phone: "+261 34 12 345 67",
    logo: "/logo.jpg"
  }
})

const goBack = () => router.back()
const formatDate = (date) => {
  return new Date(date).toLocaleDateString('fr-FR', { 
    day: 'numeric', month: 'long', year: 'numeric' 
  })
}

// --- Gestion de la candidature ---
const handleApply = () => {
  // Logique simplifiée : redirection vers la page de connexion
  // Dans une vraie app, on vérifierait d'abord si l'utilisateur est connecté
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <Header />
    
    <main class="flex-grow pt-20 pb-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6">
        
        <!-- Bouton retour -->
        <div class="flex items-center justify-between mb-8">
          <button @click="goBack" class="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition">
            <ArrowLeft :size="16" />
            <span class="text-sm font-medium">Retour</span>
          </button>
          <div class="flex gap-2">
            <button class="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition">
              <Heart :size="18" class="text-gray-400 hover:text-red-500" />
            </button>
            <button class="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition">
              <Share2 :size="18" class="text-gray-400 hover:text-blue-500" />
            </button>
          </div>
        </div>

        <!-- GRID PRINCIPALE -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <!-- COLONNE DE GAUCHE : Description et texte -->
          <div class="lg:col-span-2 space-y-6">
            
            <!-- Titre + Infos de base -->
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h1 class="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">{{ job.title }}</h1>
                  <p class="text-gray-600 mt-1 flex items-center gap-1">
                    <Building2 :size="14" /> {{ job.company }}
                  </p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <span class="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-[10px] font-bold">{{ job.type }}</span>
                  <span v-if="job.urgent" class="px-2.5 py-1 bg-red-50 text-red-700 rounded-full text-[10px] font-bold flex items-center gap-0.5">
                    <Zap :size="12" class="fill-current" /> Urgent
                  </span>
                  <span v-if="job.remote" class="px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-bold">Remote</span>
                </div>
              </div>
              <div class="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-gray-500">
                <span class="flex items-center gap-1"><MapPin :size="14" class="text-green-500" /> {{ job.location }}</span>
                <span class="flex items-center gap-1"><Calendar :size="14" /> Publiée le {{ formatDate(job.created_at) }}</span>
              </div>
            </div>

            <!-- Description -->
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Briefcase :size="18" class="text-blue-600" /> Description
              </h2>
              <p class="text-gray-600 text-sm leading-relaxed">{{ job.description }}</p>
            </div>

            <!-- Responsabilités -->
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle2 :size="18" class="text-green-500" /> Responsabilités
              </h2>
              <ul class="space-y-2">
                <li v-for="item in job.responsibilities" :key="item" class="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle2 :size="14" class="text-green-500 shrink-0 mt-0.5" />
                  {{ item }}
                </li>
              </ul>
            </div>

            <!-- Exigences -->
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Award :size="18" class="text-purple-500" /> Exigences
              </h2>
              <ul class="space-y-2">
                <li v-for="item in job.requirements" :key="item" class="flex items-start gap-2 text-sm text-gray-600">
                  <Award :size="14" class="text-blue-500 shrink-0 mt-0.5" />
                  {{ item }}
                </li>
              </ul>
            </div>

          </div>

          <!-- COLONNE DE DROITE : Salaire, Recruteur, Tags (CORRIGÉE) -->
          <div class="space-y-6">
            
            <!-- Bloc Salaire & Infos avec bouton renforcé -->
<div class="bg-white rounded-2xl shadow-md border border-gray-100 p-6 sticky top-24">
  <div class="bg-gradient-to-r from-blue-50 to-green-50 -mx-6 -mt-6 p-6 rounded-t-2xl mb-4">
    <p class="text-xs text-gray-500 uppercase font-semibold">Salaire proposé</p>
    <p class="text-green-600 font-bold text-2xl">{{ job.salary }}</p>
  </div>
  
  <!-- LIGNES D'INFORMATION -->
  <div class="space-y-3 text-sm">
    <div class="flex justify-between items-center py-2 border-b border-gray-100 w-full">
      <span class="text-gray-500">Type</span>
      <span class="font-medium text-gray-800 bg-gray-50 px-3 py-1 rounded-full text-xs">{{ job.type }}</span>
    </div>
    <div class="flex justify-between items-center py-2 border-b border-gray-100 w-full">
      <span class="text-gray-500">Localisation</span>
      <span class="font-medium text-gray-800">{{ job.location }}</span>
    </div>
    <div class="flex justify-between items-center py-2 w-full">
      <span class="text-gray-500">Publiée</span>
      <span class="font-medium text-gray-800">{{ formatDate(job.created_at) }}</span>
    </div>
  </div>

  <!-- BOUTON POSTULER RENFORCÉ -->
  <div class="mt-6 pt-4 border-t border-gray-100">
    <button @click="handleApply" class="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all hover:scale-[1.03] flex items-center justify-center gap-3">
  <Send :size="20" /> Postuler
</button>
    <p class="text-center text-xs text-gray-400 mt-2">Connectez-vous ou créez un compte pour postuler</p>
  </div>
</div>

            <!-- Bloc Recruteur -->
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 :size="16" class="text-blue-600" /> Recruteur
              </h3>
              <div class="flex items-center gap-3 mb-3">
                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center text-white font-bold">
                  <Building2 :size="20" />
                </div>
                <div>
                  <p class="font-semibold text-gray-900">{{ job.recruiter.organization }}</p>
                  <p class="text-xs text-gray-500">{{ job.recruiter.name }}</p>
                </div>
              </div>
              <div class="space-y-2 text-sm">
                <a :href="`mailto:${job.recruiter.email}`" class="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
                  <Mail :size="14" /> {{ job.recruiter.email }}
                </a>
                <a :href="`tel:${job.recruiter.phone}`" class="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
                  <Phone :size="14" /> {{ job.recruiter.phone }}
                </a>
              </div>
            </div>

            <!-- Bloc Tags -->
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Tag :size="16" class="text-orange-500" /> Mots-clés
              </h3>
              <div class="flex flex-wrap gap-1.5">
                <span v-for="tag in job.tags" :key="tag" class="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
                  {{ tag }}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
    <Footer />
  </div>
</template>
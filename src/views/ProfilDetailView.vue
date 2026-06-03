<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  ArrowLeft, MapPin, Briefcase, CheckCircle2, 
  Phone, Mail, Heart, Share2, Award, 
  GraduationCap, Globe, Home, Calendar, 
  Users, ShieldCheck, Code2
} from 'lucide-vue-next'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const router = useRouter()
const candidateId = route.params.id

// --- Données simulées ---
const candidate = ref({
  id: candidateId,
  first_name: "Sarah",
  last_name: "Rakoto",
  job_target: "Ingénieure Agronome",
  location: "Tsiroanomandidy",
  age: 28,
  address: "Lot 123, Ambohibary",
  skills: ["Agriculture", "Irrigation", "Gestion", "Formation", "Développement durable"],
  experience: "5 ans",
  bio: "Ingénieure agronome passionnée par l'agriculture durable et la formation des agriculteurs locaux. Je souhaite mettre mes compétences au service du développement de la région Bongolava.",
  education: [
    { degree: "Master en Agronomie", school: "Université d'Antananarivo", year: "2020" },
    { degree: "Licence en Biologie Végétale", school: "Université de Mahajanga", year: "2017" }
  ],
  certifications: ["Formation en Agriculture Durable (2022)", "Certificat en Gestion des Projets (2021)"],
  languages: ["Français", "Anglais", "Malagasy"],
  phone: "+261 34 56 78 90",
  email: "sarah.rakoto@email.mg",
  photo: null,
  available: true
})

const goBack = () => router.back()
const getInitials = () => (candidate.value.first_name[0] + candidate.value.last_name[0]).toUpperCase()
const isSaved = ref(false)
const toggleSave = () => isSaved.value = !isSaved.value
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-32">
    <Header />

    <!-- Barre de navigation sticky -->
    <nav class="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <button @click="goBack" class="flex items-center gap-2 text-gray-900 font-bold text-sm">
          <div class="p-2 rounded-xl bg-gray-50 hover:bg-blue-50 hover:text-blue-600 transition">
            <ArrowLeft :size="18" />
          </div>
          <span class="hidden sm:inline">Retour</span>
        </button>
        <div class="flex gap-2">
          <button @click="toggleSave" :class="`p-2.5 rounded-xl border transition ${isSaved ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-gray-100 text-gray-400 hover:text-red-500'}`">
            <Heart :size="18" :fill="isSaved ? 'currentColor' : 'none'" />
          </button>
          <button class="p-2.5 rounded-xl bg-white border border-gray-100 text-gray-400 hover:text-blue-600 transition">
            <Share2 :size="18" />
          </button>
        </div>
      </div>
    </nav>

    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        <!-- Colonne latérale (gauche) -->
        <div class="lg:col-span-4 space-y-6">
          <!-- Carte de présentation -->
          <div class="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative">
            <div class="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-600 to-pink-500" />
            <div class="p-6 text-center">
              <div class="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl shadow-md mb-4">
                <span>{{ getInitials() }}</span>
              </div>
              <h1 class="text-xl font-bold text-gray-900 mb-1">{{ candidate.first_name }} {{ candidate.last_name }}</h1>
              <p class="text-purple-600 font-bold text-sm mb-3">{{ candidate.job_target }}</p>
              <div class="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-[9px] font-bold border border-green-100 mb-4">
                <ShieldCheck :size="12" /> Profil vérifié
              </div>
              <div class="space-y-3 text-left pt-4 border-t border-gray-100">
                <div class="flex items-center gap-3 text-gray-600">
                  <div class="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center"><MapPin :size="14" class="text-gray-400" /></div>
                  <span class="font-medium text-sm">{{ candidate.location }}</span>
                </div>
                <div class="flex items-center gap-3 text-gray-600">
                  <div class="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center"><Home :size="14" class="text-gray-400" /></div>
                  <span class="font-medium text-sm">{{ candidate.address }}</span>
                </div>
                <div class="flex items-center gap-3 text-gray-600">
                  <div class="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center"><Calendar :size="14" class="text-gray-400" /></div>
                  <span class="font-medium text-sm">{{ candidate.age }} ans</span>
                </div>
                <div class="flex items-center gap-3 text-gray-600">
                  <div class="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center"><Briefcase :size="14" class="text-gray-400" /></div>
                  <span class="font-medium text-sm">{{ candidate.experience }} d'expérience</span>
                </div>
                <div class="flex items-center gap-3 text-gray-600">
                  <div class="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center"><Phone :size="14" class="text-gray-400" /></div>
                  <span class="font-medium text-sm">{{ candidate.phone }}</span>
                </div>
              </div>
            </div>
            <div class="p-6 bg-gray-50 border-t border-gray-100 space-y-3">
              <a :href="`mailto:${candidate.email}`" class="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-bold text-[10px] uppercase hover:opacity-90 transition shadow-md">
                <Mail :size="14" /> Contacter par email
              </a>
            </div>
          </div>

          <!-- Certifications -->
          <div v-if="candidate.certifications.length > 0" class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div class="flex items-center gap-2 mb-4">
              <Award :size="18" class="text-purple-600" />
              <h3 class="font-bold text-gray-900">Certifications</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <span v-for="cert in candidate.certifications" :key="cert" class="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium">{{ cert }}</span>
            </div>
          </div>

          <!-- Langues -->
          <div v-if="candidate.languages.length > 0" class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div class="flex items-center gap-2 mb-4">
              <Globe :size="18" class="text-purple-600" />
              <h3 class="font-bold text-gray-900">Langues</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <span v-for="lang in candidate.languages" :key="lang" class="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-medium">{{ lang }}</span>
            </div>
          </div>
        </div>

        <!-- Colonne principale (droite) -->
        <div class="lg:col-span-8 space-y-6">
          <!-- Compétences -->
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-md">
                <Code2 :size="18" />
              </div>
              <h2 class="text-lg font-bold text-gray-900">Compétences</h2>
            </div>
            <div class="flex flex-wrap gap-2">
              <span v-for="skill in candidate.skills" :key="skill" class="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium">{{ skill }}</span>
            </div>
          </div>

          <!-- Biographie -->
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 class="text-lg font-bold text-gray-900 mb-3">À propos</h2>
            <p class="text-gray-600 text-sm leading-relaxed">{{ candidate.bio }}</p>
          </div>

          <!-- Formation -->
          <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-md">
                <GraduationCap :size="18" />
              </div>
              <h2 class="text-lg font-bold text-gray-900">Formation</h2>
            </div>
            <div class="space-y-4">
              <div v-for="(edu, index) in candidate.education" :key="index" class="p-4 bg-gray-50 rounded-xl border-l-4 border-purple-500">
                <p class="font-semibold text-gray-900">{{ edu.degree }}</p>
                <p class="text-gray-600 text-sm">{{ edu.school }} • {{ edu.year }}</p>
              </div>
            </div>
          </div>

          <!-- Contact (bouton CTA) -->
          <div class="pt-4">
            <a href="/login" class="block w-full py-3.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-bold text-center hover:shadow-lg transition-all">
              Contacter ce talent
            </a>
            <p class="text-center text-xs text-gray-400 mt-2">Connectez-vous ou créez un compte pour contacter</p>
          </div>
        </div>
      </div>
    </main>

    <Footer />
  </div>
</template>
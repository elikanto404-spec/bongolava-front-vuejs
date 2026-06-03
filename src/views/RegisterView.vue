<script setup>
import { ArrowLeft } from 'lucide-vue-next'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const goBack = () => router.back()
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main class="flex-grow pt-20 pb-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div class="max-w-md mx-auto">
        <!-- Bouton retour -->
        <button @click="goBack" class="flex items-center gap-2 text-gray-500 hover:text-green-600 transition mb-6 text-sm">
          <ArrowLeft :size="16" />
          Retour à l'accueil
        </button>

        <!-- Carte d'inscription -->
        <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 p-6 md:p-8">
          <h1 class="text-2xl md:text-3xl font-black text-gray-900 mb-2">Inscription</h1>
          <p class="text-gray-500 text-sm mb-6">Créez votre compte pour accéder à tous les services.</p>

          <div class="space-y-4">
            <p class="text-sm text-gray-600">
              L'inscription et la gestion de votre compte se font directement sur la plateforme Drupal.
            </p>

            <a 
              href="/user/register" 
              class="block w-full py-3.5 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-xl font-bold text-center hover:shadow-lg transition-all"
            >
              S'inscrire sur Drupal
            </a>

            <div class="text-center text-sm text-gray-500 mt-4">
              Déjà un compte ? 
              <a href="/user/login" class="text-green-600 font-semibold hover:underline">Se connecter</a>
            </div>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
</template>
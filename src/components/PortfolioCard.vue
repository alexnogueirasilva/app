<template>
  <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
    <div class="card-body">
      <div class="h-48 gradient-bg rounded-lg mb-4 flex items-center justify-center">
        <span class="text-white text-6xl">🚀</span>
      </div>
      <h3 class="card-title text-xl mb-2">{{ title }}</h3>
      <p class="text-gray-600 mb-4">{{ description }}</p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in tags"
          :key="tag"
          class="badge badge-outline"
        >
          {{ tag }}
        </span>
      </div>
      <div class="card-actions justify-end mt-4">
        <button class="btn btn-primary btn-sm">Ver Projeto</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  tags: string[]
}>()
</script>

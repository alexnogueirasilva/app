<template>
  <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
    <div class="card-body">
      <div class="text-6xl mb-4">{{ icon }}</div>
      <h3 class="card-title text-2xl mb-3">
        <span :class="`text-${color}`">{{ title }}</span>
      </h3>
      <p class="text-gray-600">{{ description }}</p>
      <div class="card-actions justify-end mt-4">
        <button :class="`btn btn-${color} btn-sm`">Saiba Mais</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  icon: string
  color: string
}>()
</script>

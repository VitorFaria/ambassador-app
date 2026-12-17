<script setup lang="ts">
import { api } from '@/services/api';
import { computed, onMounted, ref } from 'vue';

  interface IRankings {
    [key: string]: number
  }

  const errorMessage = ref<string | null>(null)
  const rankings = ref<IRankings[]>([])
  const rankingEntries = computed(() =>
    Object.entries(rankings.value ?? {})
  )

  onMounted(async () => {
    try {
      const {data} = await api.get<IRankings[]>('/rankings')
      rankings.value = data
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage.value)
      rankings.value = []
    }
  })
</script>

<template>
  <v-container>
    <v-table class="bg-grey-lighten-3">
      <thead>
        <tr>
          <th class="text-left bg-grey-darken-2">
            #
          </th>
          <th class="text-left bg-grey-darken-2">
            Name
          </th>
          <th class="text-left bg-grey-darken-2">
            Revenue
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="([name, value], i) in rankingEntries"
          :key="i"
        >
          <td>{{ i + 1 }}</td>
          <td>{{ name }}</td>
          <td>{{ value }}</td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
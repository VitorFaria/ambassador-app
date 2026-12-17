<script setup lang="ts">
import { api } from '@/services/api'
import { onMounted, ref } from 'vue'

  interface IStats {
    id: number
    code: string
    count: number
    revenue: number
  }

  const errorMessage = ref<string | null>(null)
  const linkStats = ref<IStats[]>([])
  const checkoutUrl = (code: string) => `${import.meta.env.VITE_CHECKOUT_URL}/${code}`

  onMounted(async () => {
    try {
      const {data} = await api.get<IStats[]>('/stats')
      linkStats.value = data
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage.value)
      linkStats.value = []
    }
  })
</script>

<template>
  <v-container>
    <v-table class="bg-grey-lighten-3">
      <thead>
        <tr>
          <th class="text-left bg-grey-darken-2">
            Link
          </th>
          <th class="text-left bg-grey-darken-2">
            Users
          </th>
          <th class="text-left bg-grey-darken-2">
            Revenue
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="item in linkStats"
          :key="item.id"
        >
          <td>{{ checkoutUrl(item.code) }}</td>
          <td>{{ item.count }}</td>
          <td>${{ item.revenue }}</td>
        </tr>
      </tbody>
    </v-table>
  </v-container>
</template>
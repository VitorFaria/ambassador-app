<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import Products from './Products.vue';
import type { IProduct } from '@/types/product.interface.ts';
import { api } from '@/services/api.ts';

  const errorMessage = ref<string | null>(null)
  const products = ref<IProduct[]>([])
  const filteredProducts = ref<IProduct[]>([])
  const filters = reactive({
    search: ''
  })

  onMounted(async () => {
    try {
      const {data} = await api.get<IProduct[]>('/products/frontend')

      products.value = data
      filteredProducts.value = data
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage)
      products.value = []
      filteredProducts.value = []
    }
  })

  function filtersChanged(query: string) {
    filters.search = query

    let filtered = products.value.filter(p => p.title.toLowerCase().includes(filters.search.toLowerCase())
      || p.description.toLowerCase().includes(filters.search.toLowerCase()))

    filteredProducts.value = filtered
    return filteredProducts.value
  }
</script>

<template>
  <Products 
    :products="filteredProducts"
    :filters="filters"
    @setFilters="filtersChanged"
  />
</template>
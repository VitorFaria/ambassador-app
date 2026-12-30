<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import Products from './Products.vue';
import type { IProduct, IProductFilters } from '@/types/product.interface.ts';
import { api } from '@/services/api.ts';

  const errorMessage = ref<string | null>(null)
  const products = ref<IProduct[]>([])
  const filters = reactive<IProductFilters>({
    search: '',
    sort: '',
    page: 1,
  })
  const perPage = 9
  const lastPage = ref<number>(0)

  onMounted(async () => {
    try {
      const {data} = await api.get<IProduct[]>('/products/frontend')

      products.value = data
      lastPage.value = Math.ceil(data.length / perPage)
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage.value)
      products.value = []
    }
  })

  const filteredProducts = computed(() => {
    const text = filters.search.toLowerCase()

    const filtered = products.value.filter(p => 
      p.title.toLowerCase().includes(text)
      || p.description.toLowerCase().includes(text))

    if (filters.sort === 'asc' || filters.sort === 'desc') {
      filtered.sort((a, b) => {
        const diff = a.price - b.price

        if (diff === 0) return 0

        const sign = Math.abs(diff) / diff

        return filters.sort === 'asc' ? sign : -sign
      })
    }

    lastPage.value = Math.ceil(filtered.length / perPage)
    return filtered.slice(0, filters.page * perPage)
  })

  function filtersChanged(query: Partial<IProductFilters>) {
    Object.assign(filters, query)
  }
</script>

<template>
  <Products 
    :products="filteredProducts"
    :filters="filters"
    :lastPage="lastPage"
    @setFilters="filtersChanged"
  />
</template>
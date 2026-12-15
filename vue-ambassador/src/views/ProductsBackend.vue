<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import Products from './Products.vue';
import type { IProduct, IProductWithPagination } from '@/types/product.interface.ts';
import { api } from '@/services/api.ts';

  const errorMessage = ref<string | null>(null)
  const products = ref<IProduct[]>([])
  const filters = reactive({
    search: ''
  })

  async function fetchProducts() {
    errorMessage.value = null

    try {
      const {data} = await api.get<IProductWithPagination>('/products/backend', {
        params: {
          search: filters.search
        }
      })

      products.value = data.data
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage)
      products.value = []
    }
  }

  async function handleSetFilters(query: string) {
    filters.search = query
    await fetchProducts()
  }

  onMounted(fetchProducts)
</script>

<template>
  <Products
    :products="products"
    :filters="filters"
    @setFilters="handleSetFilters"
  />
</template>
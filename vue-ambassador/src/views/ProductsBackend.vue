<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import Products from './Products.vue';
import type { IProduct, IProductFilters, IProductWithPagination } from '@/types/product.interface.ts';
import { api } from '@/services/api.ts';

  const errorMessage = ref<string | null>(null)
  const products = ref<IProduct[]>([])
  const filters = reactive<IProductFilters>({
    search: '',
    sort: '',
    page: 1
  })
  const lastPage = ref<number>(0)

  async function fetchProducts() {
    errorMessage.value = null

    try {
      const {data} = await api.get<IProductWithPagination>('/products/backend', {
        params: {
          search: filters.search || undefined,
          sort: filters.sort || undefined,
          page: filters.page || undefined
        }
      })

      products.value = filters.page === 1 ? data.data : [...products.value, ...data.data]
      lastPage.value = data.pagination.lastPage
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage.value)
      products.value = []
    }
  }

  async function handleSetFilters(query: Partial<IProductFilters>) {
    Object.assign(filters, query)
    await fetchProducts()
  }

  onMounted(fetchProducts)
</script>

<template>
  <Products
    :products="products"
    :filters="filters"
    :lastPage="lastPage"
    @setFilters="handleSetFilters"
  />
</template>
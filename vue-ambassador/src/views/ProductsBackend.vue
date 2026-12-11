<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Products from './Products.vue';
import type { IProduct, IProductWithPagination } from '@/types/product.interface.ts';
import { api } from '@/services/api.ts';

  const errorMessage = ref<string | null>(null)
  const products = ref<IProduct[]>([])

  onMounted(async () => {
    try {
      const {data} = await api.get<IProductWithPagination>('/products/backend')

      products.value = data.data
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage)
      products.value = []
    }
  })
</script>

<template>
  <Products
    :products="products"
  />
</template>
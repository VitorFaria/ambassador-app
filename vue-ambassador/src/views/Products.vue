<script setup lang="ts">
import AppTextField from '@/components/AppTextField.vue';
import type { IProduct, IProductFilters } from '@/types/product.interface';

  const props = defineProps({
    products: {
      type: Array as () => IProduct[],
      required: true
    },
    filters: {
      type: Object as () => IProductFilters,
      required: false
    }
  })

  const emit = defineEmits<{
    setFilters: [query: string]
  }>()

  const MIN_SEARCH_CHARS = 3

  function onSearch(value: string | number | null | undefined) {
    const text = value == null ? '' : String(value).trim()
    if (text.length === 0 || text.length >= MIN_SEARCH_CHARS) {
      emit('setFilters', text)
    }
  }
</script>

<template>
  <v-container>
    <AppTextField
      :model-value="filters?.search"
      label="Search"
      type="text"
      variant="underlined"
      icon="mdi-magnify"
      @update:model-value="onSearch"
    />
    <v-row>
      <v-col
        v-for="product in products"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="h-100">
          <v-img
            class="align-end text-white"
            height="200"
            :src="product.image_url"
            cover
          />

          <v-card-title class="pt-4">
            {{ product.title }}
          </v-card-title>

          <v-card-text>
            <div>{{ product.description }}</div>

            <div>${{ product.price }}</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
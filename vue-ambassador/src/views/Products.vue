<script setup lang="ts">
import AppTextField from '@/components/AppTextField.vue';
import Button from '@/components/Button.vue';
import type { IProduct, IProductFilters } from '@/types/product.interface';
import { ref } from 'vue';

  const props = defineProps({
    products: {
      type: Array as () => IProduct[],
      required: true
    },
    filters: {
      type: Object as () => IProductFilters,
      required: false
    },
    lastPage: {
      type: Number,
      required: true
    }
  })

  const emit = defineEmits<{
    setFilters: [query: Partial<IProductFilters>]
  }>()

  const sort = [
    {title: 'Select', value: ''},
    {title: 'ASC', value: 'asc'},
    {title: 'DESC', value: 'desc'}
  ]

  const MIN_SEARCH_CHARS = 3

  const selected = ref<number[]>([])

  const selectProduct = (id: number) => {
    if (selected.value.some(s => s === id)) {
      selected.value = selected.value.filter(s => s !== id)
      return
    }

    selected.value = [...selected.value, id]
  }

  function onSearch(value: string | number | null | undefined) {
    const text = value == null ? '' : String(value).trim()
    if (text.length === 0 || text.length >= MIN_SEARCH_CHARS) {
      emit('setFilters', { search: text, page: 1 })
    }
  }

  function onSort(type: string) {
    emit('setFilters', {sort: type.toLowerCase(), page: 1})
  }

  function loadMore() {
    console.log('HERE', props.filters)
    emit('setFilters', { page: (props.filters?.page ?? 1) + 1 })
  }
</script>

<template>
  <v-container>
    <v-row>
      <v-col cols="8" sm="8" md="8">
        <AppTextField
          :model-value="filters?.search"
          label="Search"
          type="text"
          variant="underlined"
          icon="mdi-magnify"
          @update:model-value="onSearch"
        />
      </v-col>
      <v-col cols="4" sm="4" md="4">
        <v-select
          :model-value="filters?.sort"
          label="Sort By Price"
          :items="sort"
          variant="underlined"
          @update:model-value="onSort"
        ></v-select>
      </v-col>
    </v-row>
    <v-row>
      <v-col
        v-for="product in products"
        :key="product.id"
        @click="selectProduct(product.id)"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card
          :class="selected.some(s => s === product.id) ? 'h-100 card-p selected' : 'h-100 card-p'"
        >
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
    <div class="d-flex justify-center mt-5" v-if="filters?.page && filters.page < lastPage">
      <Button
        variant="flat"
        color="primary"
        title="Load more"
        @click="loadMore"
      />
    </div>
  </v-container>
</template>

<style scoped>
  .card-p {
    cursor:pointer
  }

  .selected {
    border: 4px solid darkcyan
  }
</style>
<script setup lang="ts">
import AppTextField from '@/components/AppTextField.vue';
import Button from '@/components/Button.vue';
import { api } from '@/services/api';
import type { IProduct, IProductFilters, IProductLink } from '@/types/product.interface';
import type { IUser } from '@/types/user.interface';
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

  interface ILink {
    user: IUser
    products: IProductLink[]
    code: string
    id: number
  }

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
  const link = ref<string>('')
  const errorMessage = ref<string | null>(null)

  const selectProduct = (id: number) => {
    if (selected.value.some(s => s === id)) {
      selected.value = selected.value.filter(s => s !== id)
      return
    }

    selected.value = [...selected.value, id]
  }

  const generateLink = async () => {
    try {
      const {data} = await api.post<ILink>('/links', {
        products: selected.value
      })

      link.value = `Link generated: ${import.meta.env.VITE_CHECKOUT_URL}/${data.code}`
    } catch(err) {
      errorMessage.value = err instanceof Error 
        ? err.message 
        : 'Link was not generated. Try again in a few moments'
      console.error(errorMessage.value)
      link.value = ''
    } finally {
      setTimeout(() => {
        link.value = ''
        errorMessage.value = ''
      }, 5000)
    }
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
    <div v-if="link">
      <v-alert
        :text=link
        type="info"
        variant="tonal"
      ></v-alert>
    </div>
    <div v-if="errorMessage">
      <v-alert
        :text=errorMessage
        type="error"
        variant="tonal"
      ></v-alert>
    </div>
    <v-row>
      <v-col 
        :cols="selected.length > 0 ? 6 : 8" 
        :md="selected.length > 0 ? 6 : 8"
      >
        <AppTextField
          :model-value="filters?.search"
          label="Search"
          type="text"
          variant="underlined"
          icon="mdi-magnify"
          @update:model-value="onSearch"
        />
      </v-col>
      <v-col :cols="selected.length > 0 ? 4 : 4" 
        :md="selected.length > 0 ? 3 : 4">
        <v-select
          :model-value="filters?.sort"
          label="Sort By Price"
          :items="sort"
          variant="underlined"
          @update:model-value="onSort"
        ></v-select>
      </v-col>
      <v-col cols="2" md="3">
        <Button v-if="selected.length > 0"
          class="mt-3"
          variant="flat"
          size="default"
          color="primary"
          title="Generate Link"
          @click="generateLink"
        />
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
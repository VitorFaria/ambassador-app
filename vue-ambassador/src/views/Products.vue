<script setup lang="ts">
import type { IProduct } from '@/types/product.interface';

  const props = defineProps({
    products: {
      type: Array as () => IProduct[],
      required: true
    }
  })
</script>

<template>
  <v-container>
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
<script setup lang="ts">
import Header from '@/components/Header.vue';
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()
const pathsToShowHeader = ['/', '/backend', '/guest']
const showHeader = computed(() => pathsToShowHeader.includes(route.path))
</script>

<template>
  <Header v-if="showHeader" />
  <v-container>
    <router-view/>
  </v-container>
</template>

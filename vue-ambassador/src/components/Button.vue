<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

  defineOptions({
    inheritAttrs: false
  })

  const props = withDefaults(defineProps<{
    variant?: 'outlined' | 'flat' | 'text' | 'elevated' | 'tonal' | 'plain',
    color?: string,
    activeColor?: string,
    active?: boolean,
    exact?: boolean,
    size?: 'x-small' | 'small' | 'default' | 'large' | 'x-large'
    to?: string,
    title?: string
  }>(), {
    variant: 'outlined',
    color: 'inherit',
    active: undefined,
    exact: false,
    size: 'default'
  })

  const route = useRoute()

const isRouteActive = computed(() => {
  if (typeof props.active === 'boolean') return props.active

  if (!props.to) return false

  if (props.exact || props.to === '/') {
    return route.path === props.to
  }

  return route.path === props.to || route.path.startsWith(`${props.to}/`)
})
</script>

<template>
  <v-btn
    v-bind="$attrs"
    :variant="variant"
    :color="color"
    :active-color="activeColor"
    :active="isRouteActive"
    :size="size"
    :to="to"
  >
    <slot>{{ title }}</slot>
  </v-btn>
</template>
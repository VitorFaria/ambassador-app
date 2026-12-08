<script setup lang="ts">
  defineOptions({
    inheritAttrs: false
  })

  const props = withDefaults(defineProps<{
    variant?: 'outlined' | 'flat' | 'text' | 'elevated' | 'tonal' | 'plain',
    color?: string,
    size?: 'x-small' | 'small' | 'default' | 'large' | 'x-large'
    to?: string,
    title?: string
  }>(), {
    variant: 'outlined',
    color: 'inherit',
    size: 'default'
  })
</script>

<template>
  <v-btn
    v-bind="$attrs"
    :variant="variant"
    :color="color"
    :size="size"
    :to="to"
  >
    <slot>{{ title }}</slot>
  </v-btn>
</template>
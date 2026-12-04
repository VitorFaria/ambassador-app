<script setup lang="ts">
import store from '@/store';
import type { IAuthenticatedUser } from '@/types/user.interface';
import { computed, ref, watch } from 'vue';

  const title = ref('')
  const description = ref('')
  const user = computed<IAuthenticatedUser>(() => store.getters.user)

  title.value = user.value ? '$' + user.value.revenue : 'Welcome'
  description.value = user.value ? 'You have earned this far' : 'Share Links to earn money'

  watch(user, () => {
    title.value = user.value ? '$' + user.value.revenue : 'Welcome'
    description.value = user.value ? 'You have earned this far' : 'Share Links to earn money'
  })
</script>

<template>
  <v-card height="200" rounded="lg">
    <div class="d-flex flex-column align-center ma-5">
      <v-card-title class="text-h4">{{title}}</v-card-title>
      <v-card-text class="text-center">
        {{description}}
      </v-card-text>
    </div>
  </v-card>
</template>

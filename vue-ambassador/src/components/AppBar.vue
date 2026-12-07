<script setup lang="ts">
import router from '@/router';
import store from '@/store';
import type { IAuthenticatedUser } from '@/types/user.interface';
import { computed } from 'vue';

  const user = computed<IAuthenticatedUser>(() => store.getters.user)

  async function handleLogout() {
    await store.dispatch('logout')
    await router.replace({ name: 'login' })
  }
</script>

<template>
  <v-app-bar flat border="b">
    <div class="d-flex align-center ga-2 ms-2">
      <v-btn variant="text" to="/">Frontend</v-btn>
      <v-btn variant="text" to="/backend">Backend</v-btn>
    </div>
    <v-spacer />

    <div class="d-flex align-center ga-2 me-2">
      <template v-if="user">
        <span v-if="user" class="mr-4">
          <router-link
            class="
            text-body-2
            font-weight-medium 
            me-1
            text-grey-darken-3 
            text-decoration-none 
            text-capitalize" 
            to="/profile"
          >
          {{  user.first_name }} {{  user.last_name }}
          </router-link>
        </span>
        <v-btn
          variant="outlined"
          size="small"
          to="/stats"
        >
          View Stats
        </v-btn>
        <v-btn
          variant="outlined"
          size="small"
          @click="handleLogout"
        >
          Logout
        </v-btn>
      </template>
      <template v-else>
        <v-btn variant="text" to="/register">
          Signup
        </v-btn>
        <v-btn variant="text" color="primary" to="/login">
          Login
        </v-btn>
      </template>
    </div>
  </v-app-bar>
</template>
<script setup lang="ts">
import router from '@/router';
import store from '@/store';
import type { IAuthenticatedUser } from '@/types/user.interface';
import { computed } from 'vue';
import Button from './Button.vue';
import { useRoute } from 'vue-router';

  const route = useRoute()

  const user = computed<IAuthenticatedUser>(() => store.getters.user)

  async function handleLogout() {
    await store.dispatch('logout')
    await router.replace({ name: 'login' })
  }

  const isFrontendActive = computed(() => route.path === '/')
  const isBackendActive = computed(() => route.path.startsWith('/backend'))
</script>

<template>
  <v-app-bar flat border="b">
    <div class="d-flex align-center ga-2 ms-2">
      <Button
        variant="text"
        to="/"
        title="Frontend"
        active-color="primary"
        :active="isFrontendActive"
      />
      <Button
        variant="text"
        to="/backend"
        title="Backend"
        active-color="primary"
        :active="isBackendActive"
      />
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
        <Button
          variant="outlined"
          size="small"
          color="inherit"
          to="/stats"
          title="View Stats"
        />
        <Button
         variant="outlined"
         size="small"
         color="primary"
         to="/rankings"
         title="Rankings"
        />
        <Button
          variant="outlined"
          size="small"
          @click="handleLogout"
          title="Logout"
        />
      </template>
      <template v-else>
        <Button
          variant="text"
          to="/register"
          title="Signup"
        />
        <Button
          variant="text"
          to="/login"
          color="primary"
          title="Login"
        />
      </template>
    </div>
  </v-app-bar>
</template>
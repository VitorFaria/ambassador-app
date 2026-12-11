<script setup lang="ts">
import router from '@/router';
import store from '@/store';
import type { IAuthenticatedUser } from '@/types/user.interface';
import { computed } from 'vue';
import Button from './Button.vue';
import { useRoute } from 'vue-router';

  const route = useRoute()

  const user = computed<IAuthenticatedUser>(() => store.getters.user)

  interface INavItem {
    title: string
    to: string
    exact: boolean
    color?: string
  }

  const productNavItems: INavItem[] = [
    { title: 'Frontend', to: '/', exact: true },
    { title: 'Backend', to: '/backend', exact: false }
  ]

  const accountNavItems: INavItem[] = [
    { title: 'View Stats', to: '/stats', exact: false, color: 'inherit' },
    { title: 'Rankings', to: '/rankings', exact: false, color: 'primary' }
  ]

  async function handleLogout() {
    await store.dispatch('logout')
    await router.replace({ name: 'login' })
  }
</script>

<template>
  <v-app-bar flat border="b">
    <div class="d-flex align-center ga-2 ms-2">
      <Button v-if="user" v-for="item in productNavItems"
        :key="item.to"
        variant="text"
        :to="item.to"
        :title="item.title"
        :exact="item.exact"
        active-color="primary"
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
        <Button v-for="item in accountNavItems"
          variant="outlined"
          size="small"
          :color="item.color"
          :to="item.to"
          :exact="item.exact"
          :title="item.title"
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
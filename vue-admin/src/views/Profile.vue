<script setup lang="ts">
import AppTextField from '@/components/AppTextField.vue';
import { api } from '@/services/api';
import type { RootState } from '@/store';
import type { IAuthenticatedUser } from '@/types/user.interface';
import { computed, reactive, ref } from 'vue';
import { useStore } from 'vuex';

  const store = useStore<RootState>()
  const user = computed(() => store.state.user)
  
  const accountForm = ref()
  const passwordForm = ref()
   const infoData = reactive({
    first_name: user.value?.first_name,
    last_name: user.value?.last_name,
    email: user.value?.email
  })
  const passwordData = reactive({
    current_password: '',
    password: '',
    password_confirmation: ''
  })
  const isSubmitting = ref(false)
  const isSubmittingPassword = ref(false)
  const errorMessage = ref<string | null>(null)

  const firstNameRules = [
    (value: string) => !!value?.trim() || 'This field is required.',
    (value: string) => value.length >= 3 || 'First Name must have at least 3 characters.'
  ]

  const lastNameRules = [
    (value: string) => !!value?.trim() || 'This field is required.',
    (value: string) => value.length >= 3 || 'Last Name must have at least 3 characters.'
  ]

  const emailRules = [
    (value: string) => !!value?.trim() || 'Email is required.',
    (value: string) => /.+@.+\..+/.test(value) || 'Enter a valid email address.'
  ]

  const currentPasswordRules = [
    (value: string) => !!value || 'Password is required.',
    (value: string) => value.length >= 8 || 'Password must be at least 8 characters.'
  ]

  const newPasswordRules = [
    (value: string) => !!value || 'Password is required.',
    (value: string) => value.length >= 8 || 'Password must be at least 8 characters.'
  ]
  
  const newPasswordConfirmationRules = [
    (value: string) => !!value || 'Please confirm your password.',
    (value: string) => value === passwordData.password || 'Passwords do not match.'
  ]

  async function accountSubmit() {
    errorMessage.value = null

    const { valid } = await accountForm.value.validate()
    if (!valid) return

    isSubmitting.value = true

    try {
      const { data } = await api.put<IAuthenticatedUser>('/user/info', infoData)

      store.commit('setUser', data)
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage.value)
    } finally {
      isSubmitting.value = false
    }
  }

  async function passwordSubmit() {
    errorMessage.value = null

    const { valid } = await passwordForm.value.validate()
    if (!valid) return

    isSubmittingPassword.value = true

    try {
      await api.put('/user/password', passwordData)
      passwordForm.value.reset()
    } catch (err) {
      errorMessage.value = err instanceof Error ? err.message : 'Something went wrong.'
      console.error(errorMessage.value)
    } finally {
      isSubmittingPassword.value = false
    }
  }
</script>

<template>
  <v-container class="py-12">
    <h3 class="mb-5">Account Information</h3>
    <v-form ref="accountForm" @submit.prevent="accountSubmit">
      <v-alert
        v-if="errorMessage"
        type="error"
        variant="tonal"
        class="mb-4"
      >
        {{ errorMessage }}
      </v-alert>
      <AppTextField
        v-model="infoData.first_name"
        label="First Name"
        type="input"
        autocomplete="first_name"
        :rules="firstNameRules"
      />

      <AppTextField
        v-model="infoData.last_name"
        label="Last Name"
        type="input"
        autocomplete="last_name"
        :rules="lastNameRules"
      />

      <AppTextField
        v-model="infoData.email"
        label="Email"
        type="input"
        autocomplete="email"
        :rules="emailRules"
      />

      <v-btn 
        type="submit" 
        color="primary" 
        variant="flat"
        :loading="isSubmitting"
        :disabled="isSubmitting"
        >
        Update Account
      </v-btn>
    </v-form>

    <h3 class="mt-5 mb-5">Change Password</h3>
    <v-form ref="passwordForm" @submit.prevent="passwordSubmit">
      <v-alert
        v-if="errorMessage"
        type="error"
        variant="tonal"
        class="mb-4"
      >
        {{ errorMessage }}
      </v-alert>
      <AppTextField
        v-model="passwordData.current_password"
        label="Current Password"
        type="password"
        autocomplete="current-password"
        :rules="currentPasswordRules"
      />

      <AppTextField
        v-model="passwordData.password"
        label="New Password"
        type="password"
        autocomplete="new-password"
        :rules="newPasswordRules"
      />

      <AppTextField
        v-model="passwordData.password_confirmation"
        label="Confirm Password"
        type="password"
        autocomplete="new-password-confirmation"
        :rules="newPasswordConfirmationRules"
      />

      <v-btn 
        type="submit" 
        color="primary" 
        variant="flat"
        :loading="isSubmittingPassword"
        :disabled="isSubmittingPassword"
        >
        Update Password
      </v-btn>
    </v-form>
  </v-container>
</template>
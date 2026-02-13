<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')

function onSubmit() {
  if (name.value.trim()) {
    authStore.login(name.value.trim())
    router.push('/')
  }
}

// If already logged in, redirect
if (authStore.isAuthenticated()) {
  router.push('/')
}
</script>

<template>
  <q-card class="q-pa-md" style="width: 400px; max-width: 90vw;">
    <q-card-section>
      <div class="text-h6">Welcome</div>
      <div class="text-subtitle2">Please enter your English Name</div>
    </q-card-section>

    <q-card-section>
      <q-form @submit="onSubmit">
        <q-input
          v-model="name"
          label="Interview Name"
          outlined
          :rules="[val => !!val || 'Name is required']"
          autofocus
        />
        
        <div class="row justify-end q-mt-md">
          <q-btn label="Login" type="submit" color="primary" />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

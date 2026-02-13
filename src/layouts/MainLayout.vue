<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

function onLogout() {
  authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="bg-white text-dark main-header" bordered>
      <q-toolbar class="page-container q-px-none">
        <div class="row items-center no-wrap">
          <div class="brand-icon-wrap">
            <q-icon name="group" color="white" size="22px" />
          </div>
          <div>
            <div class="brand-title">帳號管理系統</div>
            <div class="brand-subtitle">管理您的所有帳號</div>
          </div>
        </div>

        <q-space />

        <q-btn flat no-caps icon="logout" label="登出" class="logout-btn" @click="onLogout" />
      </q-toolbar>
    </q-header>

    <q-page-container class="bg-grey-2">
      <div class="page-container">
        <router-view />
      </div>
    </q-page-container>
  </q-layout>
</template>

<style scoped>
.main-header {
  border-bottom: 1px solid #e5e7eb;
}

.page-container {
  width: min(1080px, 92vw);
  margin: 0 auto;
}

.brand-icon-wrap {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  margin-right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #6255f4, #4f3de9);
}

.brand-title {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
}

.brand-subtitle {
  font-size: 20px;
  color: #6b7280;
}

.logout-btn {
  color: #4b5563;
  font-size: 20px;
  font-weight: 600;
}

@media (max-width: 900px) {
  .brand-title {
    font-size: 22px;
  }

  .brand-subtitle,
  .logout-btn {
    font-size: 15px;
  }
}
</style>

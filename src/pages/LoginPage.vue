<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const $q = useQuasar()

const form = ref({
  email: '',
  password: '',
  remember: false
})

function onSubmit() {
  if (!form.value.email.trim() || !form.value.password.trim()) {
    $q.notify({
      type: 'warning',
      message: '請輸入電子郵件和密碼'
    })
    return
  }

  authStore.login(form.value.email.trim())
  router.push('/')
}

// If already logged in, redirect
if (authStore.isAuthenticated()) {
  router.push('/')
}
</script>

<template>
  <div class="login-wrapper">
    <q-card class="login-card">
      <q-card-section class="text-center q-pt-xl q-pb-md">
        <div class="login-icon-wrap">
          <q-icon name="login" size="34px" color="white" />
        </div>
        <div class="login-title">歡迎回來</div>
        <div class="login-subtitle">請登入您的帳號以繼續</div>
      </q-card-section>

      <q-card-section class="q-pt-sm">
        <q-form @submit="onSubmit" class="q-gutter-md">
          <div class="field-label">電子郵件</div>
          <q-input
            v-model="form.email"
            outlined
            dense
            placeholder="your@email.com"
            type="email"
            autofocus
          >
            <template #prepend>
              <q-icon name="mail_outline" color="grey-6" />
            </template>
          </q-input>

          <div class="field-label">密碼</div>
          <q-input
            v-model="form.password"
            outlined
            dense
            placeholder="••••••••"
            type="password"
          >
            <template #prepend>
              <q-icon name="lock_outline" color="grey-6" />
            </template>
          </q-input>

          <div class="row items-center justify-between q-pt-xs">
            <q-checkbox v-model="form.remember" dense label="記住我" />
            <q-btn flat no-caps color="primary" label="忘記密碼？" class="q-pa-none" />
          </div>

          <q-btn
            label="登入"
            type="submit"
            no-caps
            icon="login"
            class="login-btn full-width"
            unelevated
          />

          <q-banner class="login-hint text-primary" rounded>
            💡 提示：輸入任意電子郵件和密碼即可登入
          </q-banner>
        </q-form>
      </q-card-section>
    </q-card>

    <div class="register-hint">
      還沒有帳號？
      <q-btn flat dense no-caps color="primary" label="立即註冊" class="q-pa-none q-ml-xs" />
    </div>
  </div>
</template>

<style scoped>
.login-wrapper {
  width: 390px;
  max-width: 92vw;
}

.login-card {
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(30, 48, 88, 0.15);
}

.login-icon-wrap {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  margin: 0 auto 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #6a5bff, #4835df);
}

.login-title {
  font-size: 30px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.2;
}

.login-subtitle {
  margin-top: 6px;
  color: #6b7280;
  font-size: 15px;
}

.field-label {
  font-size: 24px;
  font-weight: 700;
  color: #334155;
  margin-bottom: -6px;
}

.login-btn {
  margin-top: 4px;
  height: 48px;
  font-size: 22px;
  font-weight: 700;
  border-radius: 10px;
  color: #fff;
  background: linear-gradient(90deg, #5b4ef5, #4d3de6);
}

.login-hint {
  border: 1px solid #bfdbfe;
  background: #eef6ff;
  font-weight: 600;
}

.register-hint {
  text-align: center;
  margin-top: 16px;
  color: #6b7280;
  font-size: 26px;
  font-weight: 600;
}
</style>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useDialogPluginComponent, useQuasar } from 'quasar'
import { useAccountStore } from '@/stores/account'
import { RoleLevel, AccountStatus } from '@/types'
import type { Account, AccountFormDto } from '@/types'

const props = defineProps<{
  account?: Account // If provided, we are in Edit mode
}>()

const emit = defineEmits([...useDialogPluginComponent.emits, 'saved'])

const { dialogRef, onDialogHide, onDialogOK, onDialogCancel } = useDialogPluginComponent()
void dialogRef // suppress unused warning
const accountStore = useAccountStore()
const $q = useQuasar()
const formRef = ref()

const isEditMode = computed(() => !!props.account)
const dialogTitle = computed(() => isEditMode.value ? '編輯帳號' : '新增帳號')

const form = ref<AccountFormDto>({
  name: props.account?.name || '',
  email: props.account?.email || '',
  roleLevel: props.account?.roleLevel || RoleLevel.USER,
  status: props.account?.status || AccountStatus.ON
})

const roleOptions = [
  { label: '管理員', value: RoleLevel.ADMIN },
  { label: '編輯', value: RoleLevel.EDITOR },
  { label: '用戶', value: RoleLevel.USER },
  { label: '客戶', value: RoleLevel.CLIENT }
]

const statusOptions = [
  { label: '啟用', value: AccountStatus.ON },
  { label: '停用', value: AccountStatus.OFF }
]

const loading = ref(false)

async function onSubmit() {
  const valid = await formRef.value?.validate()
  if (!valid) {
    return
  }

  loading.value = true
  try {
    if (isEditMode.value && props.account) {
      await accountStore.updateAccount(props.account.id, form.value)
      $q.notify({ type: 'positive', message: '帳號更新成功' })
    } else {
      await accountStore.createAccount(form.value)
      $q.notify({ type: 'positive', message: '帳號建立成功' })
    }
    emit('saved')
    onDialogOK()
  } catch (e) {
    $q.notify({
      type: 'negative',
      message: isEditMode.value ? '更新帳號失敗' : '建立帳號失敗'
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <q-dialog ref="dialogRef" @hide="onDialogHide">
    <q-card class="q-dialog-plugin dialog-card">
      <q-card-section class="dialog-head row items-center justify-between">
        <div class="dialog-title">{{ dialogTitle }}</div>
        <q-btn flat round dense icon="close" color="grey-6" @click="onDialogCancel" />
      </q-card-section>

      <q-separator />

      <q-card-section class="q-pt-lg q-pb-md">
        <q-form ref="formRef" @submit="onSubmit" class="q-gutter-md">
          <div class="form-label">姓名 <span class="required">*</span></div>
          <q-input
            v-model="form.name"
            placeholder="請輸入姓名"
            outlined
            dense
            :rules="[val => !!val || '請輸入姓名']"
          />

          <div class="form-label">電子郵件 <span class="required">*</span></div>
          <q-input
            v-model="form.email"
            placeholder="email@example.com"
            type="email"
            outlined
            dense
            :rules="[
              val => !!val || '請輸入電子郵件',
              val => /.+@.+\..+/.test(val) || '電子郵件格式不正確'
            ]"
          />

          <div class="form-label">角色 <span class="required">*</span></div>
          <q-select
            v-model="form.roleLevel"
            :options="roleOptions"
            emit-value
            map-options
            outlined
            dense
          />

          <div class="form-label">狀態 <span class="required">*</span></div>
          <q-select
            v-model="form.status"
            :options="statusOptions"
            emit-value
            map-options
            outlined
            dense
          />
          
          <!-- Hidden submit button to enable Enter key submission -->
          <button type="submit" class="hidden"></button>
        </q-form>
      </q-card-section>

      <q-card-actions class="q-pa-md row q-col-gutter-md">
        <div class="col">
          <q-btn
            no-caps
            unelevated
            color="grey-2"
            text-color="grey-8"
            label="取消"
            class="full-width action-btn"
            @click="onDialogCancel"
          />
        </div>
        <div class="col">
          <q-btn
            no-caps
            unelevated
            color="primary"
            :label="isEditMode ? '更新帳號' : '新增帳號'"
            class="full-width action-btn"
            :loading="loading"
            @click="onSubmit"
          />
        </div>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<style scoped>
.dialog-card {
  width: 520px;
  max-width: 94vw;
  border-radius: 14px;
}

.dialog-head {
  min-height: 64px;
}

.dialog-title {
  font-size: 22px;
  font-weight: 700;
  color: #1f2937;
}

.form-label {
  font-size: 16px;
  font-weight: 700;
  color: #374151;
  margin-bottom: -6px;
}

.required {
  color: #ef4444;
}

.action-btn {
  height: 42px;
  border-radius: 10px;
  font-weight: 700;
}
</style>

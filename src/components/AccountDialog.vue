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

const isEditMode = computed(() => !!props.account)
const dialogTitle = computed(() => isEditMode.value ? 'Edit Account' : 'Create Account')

const form = ref<AccountFormDto>({
  name: props.account?.name || '',
  email: props.account?.email || '',
  roleLevel: props.account?.roleLevel || RoleLevel.USER,
  status: props.account?.status || AccountStatus.ON
})

const roleOptions = Object.values(RoleLevel)
const statusOptions = Object.values(AccountStatus)
const loading = ref(false)

async function onSubmit() {
  loading.value = true
  try {
    if (isEditMode.value && props.account) {
      await accountStore.updateAccount(props.account.id, form.value)
      $q.notify({ type: 'positive', message: 'Account updated successfully' })
    } else {
      await accountStore.createAccount(form.value)
      $q.notify({ type: 'positive', message: 'Account created successfully' })
    }
    emit('saved')
    onDialogOK()
  } catch (e) {
    $q.notify({
      type: 'negative',
      message: isEditMode.value ? 'Failed to update account' : 'Failed to create account'
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <q-dialog ref="dialogRef" @hide="onDialogHide">
    <q-card class="q-dialog-plugin" style="min-width: 400px">
      <q-card-section>
        <div class="text-h6">{{ dialogTitle }}</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input
            v-model="form.name"
            label="Name"
            outlined
            :rules="[val => !!val || 'Name is required']"
          />

          <q-input
            v-model="form.email"
            label="Email"
            type="email"
            outlined
            :rules="[
              val => !!val || 'Email is required',
              val => /.+@.+\..+/.test(val) || 'Email must be valid'
            ]"
          />

          <q-select
            v-model="form.roleLevel"
            :options="roleOptions"
            label="Role"
            outlined
          />

          <q-select
            v-model="form.status"
            :options="statusOptions"
            label="Status"
            outlined
          />
          
          <!-- Hidden submit button to enable Enter key submission -->
          <button type="submit" class="hidden"></button>
        </q-form>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn color="primary" flat label="Cancel" @click="onDialogCancel" />
        <q-btn color="primary" :label="isEditMode ? 'Update' : 'Create'" @click="onSubmit" :loading="loading" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

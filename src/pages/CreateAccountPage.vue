<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAccountStore } from '@/stores/account'
import { useQuasar } from 'quasar'
import { RoleLevel, AccountStatus } from '@/types'
import type { AccountFormDto } from '@/types'

const route = useRoute()
const router = useRouter()
const accountStore = useAccountStore()
const $q = useQuasar()

const isEditMode = computed(() => !!route.params.id)
const pageTitle = computed(() => isEditMode.value ? 'Edit Account' : 'Create Account')

const form = ref<AccountFormDto>({
  name: '',
  email: '',
  roleLevel: RoleLevel.USER,
  status: AccountStatus.ON
})

const roleOptions = Object.values(RoleLevel)
const statusOptions = Object.values(AccountStatus)

onMounted(async () => {
  if (isEditMode.value) {
    const id = route.params.id as string
    const account = await accountStore.getAccount(id)
    if (account) {
      form.value = {
        name: account.name,
        email: account.email,
        roleLevel: account.roleLevel,
        status: account.status
      }
    } else {
      $q.notify({
        type: 'negative',
        message: 'Account not found'
      })
      router.push('/')
    }
  }
})

async function onSubmit() {
  try {
    if (isEditMode.value) {
      await accountStore.updateAccount(route.params.id as string, form.value)
      $q.notify({ type: 'positive', message: 'Account updated successfully' })
    } else {
      await accountStore.createAccount(form.value)
      $q.notify({ type: 'positive', message: 'Account created successfully' })
    }
    router.push('/')
  } catch (e) {
    $q.notify({
      type: 'negative',
      message: isEditMode.value ? 'Failed to update account' : 'Failed to create account'
    })
  }
}

function onCancel() {
  router.push('/')
}
</script>

<template>
  <q-page padding>
    <div class="row justify-center">
      <div class="col-12 col-md-8 col-lg-6">
        <q-card>
          <q-card-section>
            <div class="text-h6">{{ pageTitle }}</div>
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

              <div class="row justify-end q-gutter-sm">
                <q-btn label="Cancel" flat color="primary" @click="onCancel" />
                <q-btn
                  :label="isEditMode ? 'Update' : 'Create'"
                  type="submit"
                  color="primary"
                  :loading="accountStore.loading"
                />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

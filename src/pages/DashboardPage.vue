<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAccountStore } from '@/stores/account'
import { useQuasar } from 'quasar'
import type { QTableColumn } from 'quasar'
import type { Account } from '@/types'

const router = useRouter()
const accountStore = useAccountStore()
const $q = useQuasar()

const filters = reactive({
  name: '',
  email: ''
})

const columns: QTableColumn[] = [
  { name: 'name', label: 'Name', field: 'name', align: 'left', sortable: true },
  { name: 'email', label: 'Email', field: 'email', align: 'left', sortable: true },
  { name: 'roleLevel', label: 'Role', field: 'roleLevel', align: 'left', sortable: true },
  { name: 'status', label: 'Status', field: 'status', align: 'center', sortable: true },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'right' }
]

function loadData() {
  accountStore.fetchAccounts(filters)
}

function onSearch() {
  loadData()
}

function onCreate() {
  router.push('/create-account')
}

function onEdit(row: Account) {
  router.push(`/update-account/${row.id}`) // Assuming we have this route
}

function onDelete(row: Account) {
  $q.dialog({
    title: 'Confirm',
    message: `Are you sure you want to delete account "${row.name}"?`,
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await accountStore.deleteAccount(row.id)
      $q.notify({
        color: 'positive',
        message: 'Account deleted successfully',
        icon: 'check'
      })
    } catch (e) {
      $q.notify({
        color: 'negative',
        message: 'Failed to delete account',
        icon: 'report_problem'
      })
    }
  })
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <q-page padding>
    <div class="row q-col-gutter-md q-mb-md items-center">
      <div class="col-12 col-md-3">
        <q-input v-model="filters.name" label="Filter by Name" dense outlined @keyup.enter="onSearch" />
      </div>
      <div class="col-12 col-md-3">
        <q-input v-model="filters.email" label="Filter by Email" dense outlined @keyup.enter="onSearch" />
      </div>
      <div class="col-12 col-md-auto">
        <q-btn label="Search" color="primary" icon="search" @click="onSearch" />
      </div>
      <div class="col-grow text-right">
        <q-btn label="Create Account" color="secondary" icon="add" @click="onCreate" />
      </div>
    </div>

    <q-table
      title="Accounts"
      :rows="accountStore.accounts"
      :columns="columns"
      row-key="id"
      :loading="accountStore.loading"
    >
      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-chip
            :color="props.row.status === 'ON' ? 'positive' : 'grey'"
            text-color="white"
            dense
          >
            {{ props.row.status }}
          </q-chip>
        </q-td>
      </template>

      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <q-btn flat round dense color="primary" icon="edit" @click="onEdit(props.row)" />
          <q-btn flat round dense color="negative" icon="delete" @click="onDelete(props.row)" />
        </q-td>
      </template>
    </q-table>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { useAccountStore } from '@/stores/account'
import { useQuasar } from 'quasar'
import type { QTableColumn } from 'quasar'
import type { Account } from '@/types'
import AccountDialog from '@/components/AccountDialog.vue'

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

function openAccountDialog(account?: Account) {
  $q.dialog({
    component: AccountDialog,
    componentProps: {
      account
    }
  }).onOk(() => {
    // Refresh list after successful create/update
    loadData()
  })
}

function onCreate() {
  openAccountDialog()
}

function onEdit(row: Account) {
  openAccountDialog(row)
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
        <q-input 
            v-model="filters.name" 
            label="Filter by Name" 
            dense 
            outlined 
            bg-color="white"
            @keyup.enter="onSearch" 
        >
            <template v-slot:append>
                <q-icon name="search" class="cursor-pointer" @click="onSearch" />
            </template>
        </q-input>
      </div>
      <div class="col-12 col-md-3">
        <q-input 
            v-model="filters.email" 
            label="Filter by Email" 
            dense 
            outlined 
            bg-color="white"
            @keyup.enter="onSearch" 
        >
             <template v-slot:append>
                <q-icon name="search" class="cursor-pointer" @click="onSearch" />
            </template>
        </q-input>
      </div>
      <div class="col-grow text-right">
        <q-btn label="Create Account" color="primary" icon="add" @click="onCreate" unelevated />
      </div>
    </div>

    <q-card flat bordered>
        <q-table
        title="Accounts List"
        :rows="accountStore.accounts"
        :columns="columns"
        row-key="id"
        :loading="accountStore.loading"
        flat
        >
        <template v-slot:body-cell-status="props">
            <q-td :props="props">
            <q-chip
                :color="props.row.status === 'ON' ? 'positive' : 'grey'"
                text-color="white"
                size="sm"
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
    </q-card>
  </q-page>
</template>

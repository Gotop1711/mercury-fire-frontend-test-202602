<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useAccountStore } from '@/stores/account'
import { useQuasar } from 'quasar'
import type { Account } from '@/types'
import AccountDialog from '@/components/AccountDialog.vue'
import { AccountStatus, RoleLevel } from '@/types'

const accountStore = useAccountStore()
const $q = useQuasar()

const keyword = ref('')

const roleLabelMap: Record<RoleLevel, string> = {
  [RoleLevel.ADMIN]: '管理員',
  [RoleLevel.EDITOR]: '編輯',
  [RoleLevel.USER]: '用戶',
  [RoleLevel.CLIENT]: '客戶'
}

const statusLabelMap: Record<AccountStatus, string> = {
  [AccountStatus.ON]: '啟用',
  [AccountStatus.OFF]: '停用'
}

const filteredAccounts = computed(() => {
  const query = keyword.value.trim().toLowerCase()
  if (!query) {
    return accountStore.accounts
  }

  return accountStore.accounts.filter((account) => {
    const roleLabel = roleLabelMap[account.roleLevel]?.toLowerCase() || ''
    return [account.name, account.email, account.roleLevel, roleLabel]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })
})

const totalCount = computed(() => filteredAccounts.value.length)
const enabledCount = computed(() => filteredAccounts.value.filter((item) => item.status === AccountStatus.ON).length)
const disabledCount = computed(() => filteredAccounts.value.filter((item) => item.status === AccountStatus.OFF).length)

function loadData() {
  accountStore.fetchAccounts()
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
    title: '刪除帳號',
    message: `確定要刪除「${row.name}」嗎？`,
    cancel: true,
    persistent: true
  }).onOk(async () => {
    try {
      await accountStore.deleteAccount(row.id)
      $q.notify({
        color: 'positive',
        message: '帳號刪除成功',
        icon: 'check'
      })
    } catch (e) {
      $q.notify({
        color: 'negative',
        message: '刪除帳號失敗',
        icon: 'report_problem'
      })
    }
  })
}

function getRoleLabel(role: RoleLevel) {
  return roleLabelMap[role]
}

function getStatusLabel(status: AccountStatus) {
  return statusLabelMap[status]
}

function getCreatedDate(account: Account) {
  const source = account.createdAt || account.createdDate
  if (!source) {
    return '--'
  }

  const d = new Date(source)
  if (Number.isNaN(d.getTime())) {
    return source
  }

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <q-page class="dashboard-page q-py-xl">
    <div class="row q-col-gutter-md items-center q-mb-md">
      <div class="col-12 col-md">
        <q-input
          v-model="keyword"
          dense
          outlined
          bg-color="white"
          placeholder="搜尋帳號（姓名、郵件、角色）..."
          class="search-input"
        >
          <template #prepend>
            <q-icon name="search" color="grey-5" />
          </template>
        </q-input>
      </div>

      <div class="col-12 col-md-auto">
        <q-btn
          color="primary"
          unelevated
          no-caps
          icon="add"
          label="新增帳號"
          class="create-btn"
          @click="onCreate"
        />
      </div>
    </div>

    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-12 col-md-4">
        <q-card flat bordered class="stats-card">
          <q-card-section>
            <div class="stats-label">總帳號數</div>
            <div class="stats-value">{{ totalCount }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-4">
        <q-card flat bordered class="stats-card">
          <q-card-section>
            <div class="stats-label">啟用中</div>
            <div class="stats-value">{{ enabledCount }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-4">
        <q-card flat bordered class="stats-card">
          <q-card-section>
            <div class="stats-label">已停用</div>
            <div class="stats-value">{{ disabledCount }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div v-for="account in filteredAccounts" :key="account.id" class="col-12 col-md-4">
        <q-card flat bordered class="account-card">
          <q-card-section>
            <div class="row items-center no-wrap q-mb-md">
              <q-avatar size="46px" class="account-avatar">
                <q-icon name="person_outline" size="28px" color="white" />
              </q-avatar>

              <div class="q-ml-md">
                <div class="account-name">{{ account.name }}</div>
                <q-chip
                  dense
                  :color="account.status === AccountStatus.ON ? 'positive' : 'grey-5'"
                  text-color="white"
                  class="q-ma-none q-mt-xs"
                >
                  {{ getStatusLabel(account.status) }}
                </q-chip>
              </div>
            </div>

            <div class="account-meta-row">
              <q-icon name="mail_outline" size="18px" color="grey-7" />
              <span>{{ account.email }}</span>
            </div>

            <div class="account-meta-row">
              <q-icon name="person_outline" size="18px" color="grey-7" />
              <span>{{ getRoleLabel(account.roleLevel) }}</span>
            </div>

            <div class="account-meta-row q-mb-sm">
              <q-icon name="calendar_today" size="16px" color="grey-7" />
              <span>{{ getCreatedDate(account) }}</span>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-actions class="row q-col-gutter-sm q-pa-md">
            <div class="col">
              <q-btn
                unelevated
                no-caps
                icon="edit"
                label="編輯"
                color="indigo-1"
                text-color="primary"
                class="full-width"
                @click="onEdit(account)"
              />
            </div>
            <div class="col">
              <q-btn
                unelevated
                no-caps
                icon="delete"
                label="刪除"
                color="red-1"
                text-color="negative"
                class="full-width"
                @click="onDelete(account)"
              />
            </div>
          </q-card-actions>
        </q-card>
      </div>

      <div v-if="!accountStore.loading && filteredAccounts.length === 0" class="col-12">
        <q-card flat bordered class="empty-card">
          <q-card-section class="text-center text-grey-6">查無符合條件的帳號</q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<style scoped>
.dashboard-page {
  min-height: calc(100vh - 86px);
}

.search-input :deep(.q-field__control) {
  border-radius: 12px;
}

.create-btn {
  height: 44px;
  padding: 0 18px;
  border-radius: 10px;
  font-weight: 700;
}

.stats-card {
  border-radius: 12px;
}

.stats-label {
  font-size: 26px;
  font-weight: 600;
  color: #4b5563;
}

.stats-value {
  margin-top: 6px;
  font-size: 34px;
  font-weight: 700;
  color: #111827;
}

.account-card {
  border-radius: 12px;
}

.account-avatar {
  background: linear-gradient(135deg, #6357f5, #533fe8);
}

.account-name {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
}

.account-meta-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 22px;
  color: #4b5563;
  margin-bottom: 8px;
}

.empty-card {
  border-radius: 12px;
}

@media (max-width: 900px) {
  .stats-label {
    font-size: 16px;
  }

  .stats-value {
    font-size: 24px;
  }

  .account-name {
    font-size: 20px;
  }

  .account-meta-row {
    font-size: 14px;
  }
}
</style>

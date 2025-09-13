<script lang="ts" setup>
import { useAccountsStore } from '@/stores/accounts'
import type { Account, Tags } from '@/types/account'
import AccountTableRow from '@/components/AccountTableRow.vue'

const store = useAccountsStore()
const tableHeaders = ['Метки', 'Тип записи', 'Логин', 'Пароль', '']

// Валидация
const validateField = (account: Account, field: keyof Account): boolean => {
  switch (field) {
    case 'tags':
      return stringifyTags(account.tags).length <= 50
    case 'login':
      return Boolean(account.login) && account.login.length <= 100
    case 'password':
      return account.type === 'LDAP' ? true : Boolean(account.password) && String(account.password).length <= 100
    default:
      return true
  }
}

const validateAccount = (account: Account): boolean => {
  const validation = {
    tags: validateField(account, 'tags'),
    login: validateField(account, 'login'),
    password: validateField(account, 'password')
  }

  account.validation = validation
  return Object.values(validation).every(Boolean)
}

// Обработка тегов
const parseTagsString = (tagsString: string): Tags[] => {
  if (!tagsString) return []
  return tagsString
    .split(';')
    .map(t => t.trim())
    .filter(Boolean)
    .map(text => ({ text }))
}

const stringifyTags = (tags: Tags[]): string => tags.map(t => t.text).join('; ')

// Обработчики
const handleAccountUpdate = (
  index: number,
  field: keyof Account,
  value: unknown): void => {
  const account = { ...store.accounts[index] }

  if (field === 'tags') {
    account.tags = parseTagsString(value as string)
  } else if (field === 'type') {
    account.type = value as Account['type']
    account.password = value === 'LDAP' ? null : ''
  } else {
    account[field] = value as never
  }

  account.isValid = validateAccount(account)
  store.updateAccount(index, account)
}
</script>

<template>
  <div class="max-w-5xl mx-auto p-6 space-y-4 bg-white shadow-md rounded-md">
    <div class="flex items-center gap-4">
      <h2 class="text-2xl font-bold">Учетные записи</h2>

      <button class="cursor-pointer" @click="store.addAccount">
        <i class="bi bi-plus-circle text-gray-500 hover:text-gray-700 text-xl"></i>
      </button>
    </div>

    <p class="flex gap-2 items-center px-2 py-1 bg-gray-100 text-gray-600 rounded-lg">
      <i class="bi bi-info-circle"></i>
      Для указания нескольких меток используйте разделитель « ; »
    </p>

    <div class="overflow-x-auto rounded-lg">
      <table class="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <thead class="bg-gray-200">
          <tr>
            <th v-for="(header, i) in tableHeaders" :key="i" class="px-4 py-2 text-left font-medium text-gray-700">
              {{ header }}
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-gray-200">
          <AccountTableRow v-for="(account, i) in store.accounts" :key="i" :account="account" :index="i"
            @update="handleAccountUpdate" @delete="store.deleteAccount" />
        </tbody>
      </table>
    </div>
  </div>
</template>

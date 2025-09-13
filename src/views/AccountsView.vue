<script lang="ts" setup>
import { useAccountsStore } from '@/stores/accounts'
import type { Account, Tags } from '@/types/account'

const store = useAccountsStore()

const tableHeaders = ['Метки', 'Тип записи', 'Логин', 'Пароль', '']


// Валидация
function validateField(account: Account, field: keyof Account): boolean {

  switch (field) {
    case 'tags':
      return stringifyTags(account.tags).length <= 50
    case 'login':
      return !!account.login && account.login.length <= 100
    case 'password':
      return account.type === 'LDAP' ? true : !!account.password && (account.password as string).length <= 100
    default:
      return true
  }
}

function validateAccount(account: Account): boolean {
  const tagsValid = validateField(account, 'tags')
  const loginValid = validateField(account, 'login')
  const passwordValid = validateField(account, 'password')

  account.validation = {
    tags: tagsValid,
    login: loginValid,
    password: passwordValid
  }

  return tagsValid && loginValid && passwordValid
}

// Преобразования тегов
function parseTagsString(tagsString: string): Tags[] {
  if (!tagsString) return []
  return tagsString
    .split(';')
    .map(t => t.trim())
    .filter(t => t.length > 0)
    .map(t => ({ text: t }))
}

function stringifyTags(tags: Tags[]): string {
  return tags.map(t => t.text).join('; ')
}


// Обработчики
function handleAccountUpdate(index: number, field: keyof Account, value: any) {
  const account = { ...store.accounts[index] }

  if (field === 'tags') {
    account.tags = parseTagsString(value)
  } else if (field === 'type') {
    account.type = value
    account.password = value === 'LDAP' ? null : ''
  } else {
    (account as any)[field] = value
  }

  account.isValid = validateAccount(account)
  store.updateAccount(index, account)
}

function addAccount() {
  store.addAccount()
}

function deleteAccount(index: number) {
  store.deleteAccount(index)
}
</script>

<template>
  <div class="max-w-5xl mx-auto p-6 space-y-4 bg-white shadow-md rounded-md">
    <div class="flex items-center gap-4">
      <h2 class="text-2xl font-bold">Учетные записи</h2>
      <button class="cursor-pointer" @click="addAccount">
        <i class="bi bi-plus-circle text-gray-500 hover:text-gray-700 text-xl"></i>
      </button>
    </div>

    <p class="flex gap-2 items-center px-2 py-1 bg-gray-100 text-gray-600 rounded-lg">
      <i class="bi bi-info-circle"></i>
      Для указания нескольких меток используйте разделитель «;».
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
          <tr v-for="(account, i) in store.accounts" :key="i" class="hover:bg-gray-50" :class="{
            'bg-red-50': account.isValid === false
          }">
            <!-- Метки -->
            <td class="px-4 py-2">
              <input type="text" :value="stringifyTags(account.tags)"
                @blur="handleAccountUpdate(i, 'tags', $event.target.value)"
                class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2" :class="{
                  'border-red-500': account.validation?.tags === false,
                }" maxlength="50" placeholder="Введите метки, разделённые ;" />
            </td>

            <!-- Тип -->
            <td class="px-4 py-2">
              <select :value="account.type" @change="handleAccountUpdate(i, 'type', $event.target.value)"
                class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2">
                <option value="LDAP">LDAP</option>
                <option value="Локальная">Локальная</option>
              </select>
            </td>

            <!-- Логин -->
            <td class="px-4 py-2" :colspan="account.type === 'LDAP' ? 2 : 1">
              <input type="text" :value="account.login" @blur="handleAccountUpdate(i, 'login', $event.target.value)"
                class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2" :class="{
                  'border-red-500': account.validation?.login === false,
                }" maxlength="100" placeholder="Введите логин" />
            </td>

            <!-- Пароль (только для локальной) -->
            <td v-if="account.type === 'Локальная'" class="px-4 py-2">
              <input type="password" :value="account.password as string"
                @blur="handleAccountUpdate(i, 'password', $event.target.value)"
                class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2" :class="{
                  'border-red-500': account.validation?.password === false,
                }" maxlength="100" placeholder="Введите пароль" />
            </td>

            <!-- Удалить -->
            <td class="px-4 py-2 text-right">
              <button class="cursor-pointer" @click="deleteAccount(i)">
                <i class="bi bi-trash3 text-gray-500 hover:text-gray-700"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

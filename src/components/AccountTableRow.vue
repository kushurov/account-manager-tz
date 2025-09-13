<script lang="ts" setup>
import type { Account } from '@/types/account'

const props = defineProps<{
  account: Account
  index: number
}>()

const emit = defineEmits<{
  update: [index: number, field: keyof Account, value: unknown]
  delete: [index: number]
}>()

const handleUpdate = (field: keyof Account, event: Event) => {
  const target = event.target as HTMLInputElement | HTMLSelectElement
  emit('update', props.index, field, target.value)
}

</script>

<template>
  <tr class="hover:bg-gray-50" :class="{ 'bg-red-50': account.isValid === false }">
    <!-- Метки -->
    <td class="px-4 py-2">
      <div class="relative">
        <input type="text" :value="account.tags.map(t => t.text).join('; ')"
          class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2"
          :class="{ 'border-red-500': account.validation?.tags === false }" maxlength="50"
          placeholder="Введите метки, разделённые ;" @blur="handleUpdate('tags', $event)" />

        <i v-if="account.validation?.tags === false"
          class="bi bi-exclamation-circle text-red-500 absolute right-2 top-1/2 transform -translate-y-1/2" />
      </div>
    </td>

    <!-- Тип -->
    <td class="px-4 py-2">
      <select :value="account.type" @change="handleUpdate('type', $event)"
        class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2">
        <option value="LDAP">LDAP</option>
        <option value="Локальная">Локальная</option>
      </select>
    </td>

    <!-- Логин -->
    <td class="px-4 py-2" :colspan="account.type === 'LDAP' ? 2 : 1">
      <div class="relative">
        <input type="text" :value="account.login"
          class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2"
          :class="{ 'border-red-500': account.validation?.login === false }" maxlength="100" placeholder="Введите логин"
          @blur="handleUpdate('login', $event)" />

        <i v-if="account.validation?.login === false"
          class="bi bi-exclamation-circle text-red-500 absolute right-2 top-1/2 transform -translate-y-1/2" />
      </div>
    </td>

    <!-- Пароль -->
    <td v-if="account.type === 'Локальная'" class="px-4 py-2">
      <div class="relative">
        <input type="password" :value="account.password"
          class="w-full border rounded-md px-2 py-1 focus:outline-none focus:ring-2"
          :class="{ 'border-red-500': account.validation?.password === false }" maxlength="100"
          placeholder="Введите пароль" @blur="handleUpdate('password', $event)" />

        <i v-if="account.validation?.password === false"
          class="bi bi-exclamation-circle text-red-500 absolute right-2 top-1/2 transform -translate-y-1/2" />
      </div>
    </td>

    <!-- Удалить -->
    <td class="px-4 py-2 text-right">
      <button class="cursor-pointer" @click="emit('delete', index)">
        <i class="bi bi-trash3 text-gray-500 hover:text-gray-700"></i>
      </button>
    </td>
  </tr>
</template>

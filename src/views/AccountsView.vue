<script lang="ts" setup>

// Определение типа для типа учетной записи
type AccountType = 'LDAP' | 'Локальная';

// Определение типа для строки таблицы
type TableRow = {
  tags: string;
  type: AccountType;
  login: string;
  password: string;
};


const tableHeaders = ['Метки', 'Тип записи', 'Логин', 'Пароль', '']

// Пример данных для таблицы
const data: TableRow[] = [
  { tags: 'admin; owner', type: 'LDAP', login: 'admin1', password: 'pass1' },
  { tags: 'moderator', type: 'Локальная', login: 'mod1', password: 'pass2' },
  { tags: 'user', type: 'Локальная', login: 'user1', password: 'pass3' },
];

// Функция для добавления новой учетной записи
function addAccount() {
  // Логика для добавления новой учетной записи
  alert('Добавить новую учетную запись');
}

// Функция для удаления учетной записи по индексу
function deleteAccount(index: number) {
  alert(`Удалить учетную запись с индексом ${index}`);
}
</script>

<template>
  <div class="max-w-5xl mx-auto p-6 space-y-4 bg-white shadow-md rounded-md ">

    <div class="flex items-center gap-4">
      <h2 class="text-2xl font-bold">Учетные записи</h2>
      <button class="cursor-pointer" @click="addAccount">
        <i class="bi bi-plus-circle text-gray-500 hover:text-gray-700 text-xl"></i>
      </button>
    </div>
    <p class="px-2 py-1 bg-gray-100 text-gray-600 rounded-lg">
      Для указания несколькихх меток для одной пары логин/пароль, используйте разделитель ;
    </p>

    <div class="overflow-x-auto rounded-lg">
      <table class="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <!-- Заголовок -->
        <thead class="bg-gray-200">
          <tr>
            <th v-for="(header, index) in tableHeaders" :key="index"
              class="px-4 py-2 text-left font-medium text-gray-700">
              {{ header }}
            </th>
          </tr>
        </thead>

        <!-- Тело таблицы -->
        <tbody class="divide-y divide-gray-200 border-rad-lg">
          <tr v-for="(row, index) in data" :key="index" class="hover:bg-gray-50">
            <td class="px-4 py-2">{{ row.tags }}</td>
            <td class="px-4 py-2">{{ row.type }}</td>
            <td class="px-4 py-2">{{ row.login }}</td>
            <td class="px-4 py-2">{{ row.password }}</td>
            <td class="px-4 py-2 text-right">
              <button class="cursor-pointer" @click="deleteAccount(index)">
                <i class="bi bi-trash3 text-gray-500 hover:text-gray-700"></i>
              </button>
            </td>
          </tr>

        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
import AccountsView from './views/AccountsView.vue';

</script>

<template>
  <header class="bg-slate-600 text-white p-4 shadow-md">
    <h1 class="text-3xl font-bold text-center">Менеджер учетных записей</h1>
  </header>
  <hr />
  <main class="p-4 min-h-screen bg-gray-100">
    <AccountsView />
  </main>
</template>

<style scoped></style>

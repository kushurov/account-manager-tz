import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Account } from '@/types/account'

export const useAccountsStore = defineStore('accounts', () => {
  // ---------- State ----------
  const accounts = ref<Account[]>([])

  // ---------- Actions ----------
  function addAccount(): void {
    accounts.value.push({
      tags: [],               // массив строк‑меток
      type: 'Локальная',      // тип записи
      login: '',
      password: '',
    })
  }

  function deleteAccount(index: number): void {
    accounts.value.splice(index, 1)
  }

  function updateAccount(index: number, account: Account): void {
    accounts.value[index] = account
  }

  // ---------- Persist ----------
  const persist = {
    enabled: true,
  }

  // ---------- Return ----------
  return {
    accounts,
    addAccount,
    deleteAccount,
    updateAccount,
    persist,
  }
})

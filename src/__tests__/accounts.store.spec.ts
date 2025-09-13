import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAccountsStore } from '../stores/accounts'
import type { Account } from '../types/account'

describe('accounts store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('начальное состояние содержит пустой массив аккаунтов', () => {
    const store = useAccountsStore()
    expect(store.accounts).toEqual([])
  })

  it('добавляет новый аккаунт с правильными значениями по умолчанию', () => {
    const store = useAccountsStore()
    store.addAccount()

    expect(store.accounts).toHaveLength(1)
    expect(store.accounts[0]).toEqual({
      tags: [],
      type: 'Локальная',
      login: '',
      password: '',
      validation: {
        tags: true,
        login: true,
        password: true
      },
      isValid: true
    })
  })

  it('удаляет аккаунт по индексу', () => {
    const store = useAccountsStore()
    store.addAccount()
    store.addAccount()

    expect(store.accounts).toHaveLength(2)
    store.deleteAccount(0)
    expect(store.accounts).toHaveLength(1)
  })

  it('обновляет существующий аккаунт', () => {
    const store = useAccountsStore()
    store.addAccount()

    const updatedAccount: Account = {
      tags: [{ text: 'test' }],
      type: 'LDAP',
      login: 'testuser',
      password: null,
      validation: {
        tags: true,
        login: true,
        password: true
      },
      isValid: true
    }

    store.updateAccount(0, updatedAccount)
    expect(store.accounts[0]).toEqual(updatedAccount)
  })
})

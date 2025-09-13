import { describe, it, expect, beforeEach } from 'vitest'
import type { ComponentPublicInstance } from 'vue'
import type { Account, Tags } from '@/types/account'
import { mount } from '@vue/test-utils'
import AccountsView from '../views/AccountsView.vue'
import { createPinia, setActivePinia } from 'pinia'
import { useAccountsStore } from '../stores/accounts'

interface AccountsViewComponent extends ComponentPublicInstance {
  validateField: (account: Account, field: keyof Account) => boolean
  parseTagsString: (tagsString: string) => Tags[]
  stringifyTags: (tags: Tags[]) => string
  handleAccountUpdate: (index: number, field: keyof Account, value: unknown) => void
}

describe('AccountsView', () => {
  let pinia: ReturnType<typeof createPinia>

  beforeEach(() => {
    pinia = createPinia()
    setActivePinia(pinia)
  })

  it('отображает заголовок таблицы', () => {
    const wrapper = mount(AccountsView, {
      global: {
        plugins: [pinia]
      }
    })
    expect(wrapper.find('h2').text()).toBe('Учетные записи')
  })

  describe('Функции валидации', () => {
    it('validateField корректно валидирует метки', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      const validAccount: Account = {
        tags: [{ text: 'short tag' }],
        type: 'Локальная',
        login: 'test',
        password: 'test',
        validation: { tags: true, login: true, password: true },
        isValid: true
      }

      const invalidAccount: Account = {
        ...validAccount,
        tags: [{ text: 'a'.repeat(51) }]
      }

      expect(vm.validateField(validAccount, 'tags')).toBe(true)
      expect(vm.validateField(invalidAccount, 'tags')).toBe(false)
    })

    it('validateField корректно валидирует логин', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      const validAccount: Account = {
        tags: [],
        type: 'Локальная',
        login: 'test',
        password: 'test',
        validation: { tags: true, login: true, password: true },
        isValid: true
      }

      const invalidAccount: Account = {
        ...validAccount,
        login: 'a'.repeat(101)
      }

      expect(vm.validateField(validAccount, 'login')).toBe(true)
      expect(vm.validateField(invalidAccount, 'login')).toBe(false)
    })

    it('validateField корректно валидирует пароль', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      const ldapAccount: Account = {
        tags: [],
        type: 'LDAP',
        login: 'test',
        password: null,
        validation: { tags: true, login: true, password: true },
        isValid: true
      }

      const validLocalAccount: Account = {
        ...ldapAccount,
        type: 'Локальная',
        password: 'test'
      }

      const invalidLocalAccount: Account = {
        ...validLocalAccount,
        password: 'a'.repeat(101)
      }

      expect(vm.validateField(ldapAccount, 'password')).toBe(true)
      expect(vm.validateField(validLocalAccount, 'password')).toBe(true)
      expect(vm.validateField(invalidLocalAccount, 'password')).toBe(false)
    })
  })

  describe('Обработка тегов', () => {
    it('parseTagsString корректно разбирает строку тегов', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      expect(vm.parseTagsString('tag1; tag2;  tag3')).toEqual([
        { text: 'tag1' },
        { text: 'tag2' },
        { text: 'tag3' }
      ])

      expect(vm.parseTagsString('')).toEqual([])
      expect(vm.parseTagsString('  ; ;  ')).toEqual([])
    })

    it('stringifyTags корректно преобразует теги в строку', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      const tags = [
        { text: 'tag1' },
        { text: 'tag2' },
        { text: 'tag3' }
      ]

      expect(vm.stringifyTags(tags)).toBe('tag1; tag2; tag3')
      expect(vm.stringifyTags([])).toBe('')
    })
  })

  describe('Обработка обновлений', () => {
    let pinia: ReturnType<typeof createPinia>

    beforeEach(() => {
      pinia = createPinia()
      setActivePinia(pinia)
      const store = useAccountsStore()
      store.addAccount()
    })

    it('handleAccountUpdate корректно обновляет теги', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      vm.handleAccountUpdate(0, 'tags', 'new tag')
      const store = useAccountsStore()
      expect(store.accounts[0].tags).toEqual([{ text: 'new tag' }])
    })

    it('handleAccountUpdate корректно обновляет тип и сбрасывает пароль для LDAP', async () => {
      const wrapper = mount(AccountsView, {
        global: {
          plugins: [pinia]
        }
      })
      const vm = wrapper.vm as AccountsViewComponent

      vm.handleAccountUpdate(0, 'type', 'LDAP')
      const store = useAccountsStore()
      expect(store.accounts[0].type).toBe('LDAP')
      expect(store.accounts[0].password).toBeNull()
    })
  })
})

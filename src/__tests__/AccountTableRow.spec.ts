import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AccountTableRow from '../components/AccountTableRow.vue'
import type { Account } from '../types/account'

describe('AccountTableRow', () => {
  const createAccount = (overrides = {}): Account => ({
    tags: [{ text: 'test' }],
    type: 'Локальная',
    login: 'testuser',
    password: 'password123',
    validation: {
      tags: true,
      login: true,
      password: true
    },
    isValid: true,
    ...overrides
  })

  it('отображает данные учетной записи корректно', () => {
    const account = createAccount()
    const wrapper = mount(AccountTableRow, {
      props: {
        account,
        index: 0
      }
    })

    expect((wrapper.find('input[type="text"]').element as HTMLInputElement).value).toBe('test')
    expect((wrapper.find('select').element as HTMLSelectElement).value).toBe('Локальная')
    expect((wrapper.findAll('input')[1].element as HTMLInputElement).value).toBe('testuser')
    expect((wrapper.find('input[type="password"]').element as HTMLInputElement).value).toBe('password123')
  })

  it('эмитит update при изменении тегов', async () => {
    const account = createAccount()
    const wrapper = mount(AccountTableRow, {
      props: {
        account,
        index: 0
      }
    })

    const input = wrapper.find('input[type="text"]')
    await input.setValue('new tag')
    await input.trigger('blur')

    expect(wrapper.emitted().update[0]).toEqual([0, 'tags', 'new tag'])
  })

  it('эмитит update при изменении типа', async () => {
    const account = createAccount()
    const wrapper = mount(AccountTableRow, {
      props: {
        account,
        index: 0
      }
    })

    const select = wrapper.find('select')
    await select.setValue('LDAP')

    expect(wrapper.emitted().update[0]).toEqual([0, 'type', 'LDAP'])
  })

  it('эмитит delete при нажатии на кнопку удаления', async () => {
    const account = createAccount()
    const wrapper = mount(AccountTableRow, {
      props: {
        account,
        index: 0
      }
    })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted().delete[0]).toEqual([0])
  })

  it('скрывает поле пароля для LDAP аккаунта', async () => {
    const account = createAccount({ type: 'LDAP', password: null })
    const wrapper = mount(AccountTableRow, {
      props: {
        account,
        index: 0
      }
    })

    expect(wrapper.find('input[type="password"]').exists()).toBe(false)
  })

  it('отображает индикаторы ошибок при невалидных данных', () => {
    const account = createAccount({
      validation: {
        tags: false,
        login: false,
        password: false
      },
      isValid: false
    })

    const wrapper = mount(AccountTableRow, {
      props: {
        account,
        index: 0
      }
    })

    expect(wrapper.findAll('.bi-exclamation-circle')).toHaveLength(3)
    expect(wrapper.find('tr').classes()).toContain('bg-red-50')
  })
})

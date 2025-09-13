export type Tag = {
  text: string
}

export type AccountType = 'LDAP' | 'Локальная'

export type Account = {
  tags: Tag[]
  type: AccountType
  login: string
  password: string | null
  isValid?: boolean
}

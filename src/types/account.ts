export type Tags = {
  text: string
}

export type Account = {
  tags: Tags[]
  type: 'LDAP' | 'Локальная'
  login: string
  password: string | null
  validation: {
    tags: boolean
    login: boolean
    password: boolean
  },
  isValid: boolean
}

export interface IFormData {
    id?: string
    fullName: string
    username: string
    email: string
    phoneNumber: string
    password: string
    confirmPassword: string
    gender: 'male' | 'female' | 'prefer not to say'
}
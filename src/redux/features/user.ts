import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IFormData } from "../../types";

interface IUser {
    value: IFormData | null
}

const initialState: IUser = {
    value: {
        fullName: '',
        username: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: '',
        gender: '' as any
    }
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        udpatingValues: (state, actions: PayloadAction<IFormData>) => {
            state.value = {
                ...state.value,
                ...actions.payload
            }
        }
    }
})

export const { udpatingValues } = userSlice.actions
export default userSlice.reducer
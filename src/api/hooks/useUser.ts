import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from ".."
import type { IFormData } from "../../types"

export const user = "user"

export const useUser = () => {
    const client = useQueryClient()

    const getUsers = () => useQuery({
        queryKey: [user],
        queryFn: () => api.get("user").then(res => res.data)
    })

    const getUserById = (id: string) => useQuery({
        queryKey: [user],
        queryFn: () => api.get(`user/${id}`).then(res => res.data)
    })

    const createUser = useMutation({
        mutationFn: (data: IFormData) => api.post("user", data),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: [user] })
        }
    })

    const deleteUser = useMutation({
        mutationFn: (id: string) => api.delete(`user/${id}`),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: [user] })
        }
    })

    const updateUser = useMutation({
        mutationFn: ({ id, data }: { id: string, data: IFormData }) => api.patch(`user/${id}`, data),
        onSuccess: () => {
            client.invalidateQueries({ queryKey: [user] })
        }
    })

    return { getUsers, getUserById, createUser, deleteUser, updateUser }
}
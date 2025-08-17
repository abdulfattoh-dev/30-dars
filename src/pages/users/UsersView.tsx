import { SquarePen, Trash } from 'lucide-react'
import React from 'react'
import { useUser } from '../../api/hooks/useUser'
import type { IFormData } from '../../types'
import { useDispatch, useSelector } from 'react-redux'
import { udpatingValues } from '../../redux/features/user'
import type { RootState } from '../../redux'
import { useNavigate } from 'react-router-dom'

const UsersView = () => {
    const { deleteUser, getUsers } = useUser()
    const { data } = getUsers()
    const dispatch = useDispatch()
    const user = useSelector((state: RootState) => state.user.value)
    const navigate = useNavigate()

    const handleDelete = (id: string) => {
        if (user?.id == id) {
            dispatch(udpatingValues({
                fullName: '',
                username: '',
                email: '',
                phoneNumber: '',
                password: '',
                confirmPassword: '',
                gender: '' as any
            }))
        }

        deleteUser.mutate(id)
    }

    const handleUpdate = (user: IFormData) => {
        dispatch(udpatingValues(user))
        navigate('/')
    }
    return (
        <div>
            <div className='container flex justify-center min-h-[94vh] items-center'>
                <table className="w-full border rounded-[10px] overflow-hidden">
                    <thead className="bg-[#6D7AE0] text-white">
                        <tr>
                            <th className="py-3 px-6 text-left text-nowrap">#</th>
                            <th className="py-3 px-6 text-left text-nowrap">Full Name</th>
                            <th className="py-3 px-6 text-left text-nowrap">Username</th>
                            <th className="py-3 px-6 text-left text-nowrap">Email</th>
                            <th className="py-3 px-6 text-left text-nowrap">Phone Number</th>
                            <th className="py-3 px-6 text-left text-nowrap">Password</th>
                            <th className="py-3 px-6 text-left text-nowrap">Confirm Password</th>
                            <th className="py-3 px-6 text-left text-nowrap">Gender</th>
                            <th className='py-3 px-6 text-left text-nowrap'>Update</th>
                            <th className='py-3 px-6 text-left text-nowrap'>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data?.map((user: IFormData, index: number) => (
                                <tr key={index} className="border-t border-t-gray-200 bg-white text-gray-500 font-medium hover:opacity-60">
                                    <td className="py-3 px-6 text-nowrap">{index + 1}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.fullName}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.username}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.email}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.phoneNumber}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.password}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.confirmPassword}</td>
                                    <td className="py-3 px-6 text-nowrap">{user.gender}</td>
                                    <td className="py-3 px-6 text-center"><button onClick={() => handleUpdate(user)}><SquarePen /></button></td>
                                    <td className="py-3 px-6 text-center"><button onClick={() => handleDelete(user.id || '')}><Trash /></button></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default React.memo(UsersView)
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import type { IData, IFormData } from '../../types'
import { useUser } from '../../api/hooks/useUser'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../redux'
import { udpatingValues } from '../../redux/features/user'

const schema = yup
    .object({
        id: yup.string().default(''),
        fullName: yup.string().required('Ismingizni kiriting'),
        username: yup.string().required("Username'ingizni kiriting"),
        email: yup.string().email("To'g'ri email kiriting").required("Email'ingizni kiriting"),
        phoneNumber: yup.string().required("Telefon raqamingizni kiriting"),
        password: yup.string().required("Parolingizni kiriting"),
        confirmPassword: yup.string().oneOf([yup.ref('password')], 'Parollar bir xil emas').required("Parolingizni tasdiqlang"),
        gender: yup.string().oneOf(['male', 'female', 'prefer not to say'], "Jinsingizni tanlang").required("Jinsingizni tanlang")
    })
    .required()

const Register = () => {
    const { createUser, updateUser } = useUser()
    const navigate = useNavigate()
    const user = useSelector((state: RootState) => state.user.value)
    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<IFormData>({
        resolver: yupResolver(schema),
        mode: 'onBlur'
    })

    useEffect(() => {
        if (user) {
            reset({
                id: user.id,
                fullName: user.fullName,
                username: user.username,
                email: user.email,
                phoneNumber: user.phoneNumber,
                password: user.password,
                confirmPassword: user.password,
                gender: user.gender
            })
        }
    }, [user, reset])

    const onSubmit = (formData: IFormData) => {
        const data: IData = {
            id: formData.id,
            fullName: formData.fullName,
            username: formData.username,
            email: formData.email,
            phoneNumber: formData.phoneNumber,
            password: formData.password,
            gender: formData.gender
        }
        if (user) {
            updateUser.mutate({ id: user.id || '', data }, {
                onSuccess: () => {
                    navigate('users')
                    dispatch(udpatingValues(null))
                    reset({
                        id: '',
                        fullName: '',
                        username: '',
                        email: '',
                        phoneNumber: '',
                        password: '',
                        confirmPassword: '',
                        gender: '' as any
                    })
                }
            })
        } else {
            createUser.mutate(data, {
                onSuccess: () => {
                    navigate('users')
                    reset({
                        id: '',
                        fullName: '',
                        username: '',
                        email: '',
                        phoneNumber: '',
                        password: '',
                        confirmPassword: '',
                        gender: '' as any
                    })
                }
            })
        }
    }

    return (
        <div className='bg-gradient-to-br from-[#73B5E3] to-[#9A5BB4] dark:bg-none dark:bg-black'>
            <div className='container flex justify-center min-h-[94vh] items-center'>
                <div className='bg-white p-8 rounded-md dark:bg-gray-500'>
                    <form onSubmit={handleSubmit(onSubmit)} action="">
                        <h2 className='text-2xl font-semibold'><span className='border-b-3 border-b-[#72B7E3]'>Re</span>gistration</h2>
                        <div className='grid grid-cols-2 gap-x-8 gap-y-5 pt-4 pb-6'>
                            <div>
                                <label className='flex flex-col gap-1 w-70' htmlFor="fullName">
                                    <span className='font-medium'>Full Name</span>
                                    <input className={`border-2 px-3 py-2 rounded-sm placeholder:font-medium ${errors?.fullName?.message ? 'border-red-500' : 'border-gray-200'}`} type="text" id='fullName' placeholder='Enter your name' {...register('fullName')} />
                                </label>
                                {
                                    errors?.fullName && <p className='text-red-500 text-sm'>{errors?.fullName?.message}</p>
                                }
                            </div>
                            <div>
                                <label className='flex flex-col gap-1 w-70' htmlFor="username">
                                    <span className='font-medium'>Username</span>
                                    <input className={`border-2 px-3 py-2 rounded-sm placeholder:font-medium ${errors?.username?.message ? 'border-red-500' : 'border-gray-200'}`} type="text" id='username' placeholder='Enter your username' {...register('username')} />
                                </label>
                                {
                                    errors?.username && <p className='text-red-500 text-sm'>{errors?.username?.message}</p>
                                }
                            </div>
                            <div>
                                <label className='flex flex-col gap-1 w-70' htmlFor="email">
                                    <span className='font-medium'>Email</span>
                                    <input className={`border-2 px-3 py-2 rounded-sm placeholder:font-medium ${errors?.email?.message ? 'border-red-500' : 'border-gray-200'}`} type="email" id='email' placeholder='Enter your email' {...register('email')} />
                                </label>
                                {
                                    errors?.email && <p className='text-red-500 text-sm'>{errors?.email?.message}</p>
                                }
                            </div>
                            <div>
                                <label className='flex flex-col gap-1 w-70' htmlFor="phoneNumber">
                                    <span className='font-medium'>Phone Number</span>
                                    <input className={`border-2 px-3 py-2 rounded-sm placeholder:font-medium ${errors?.phoneNumber?.message ? 'border-red-500' : 'border-gray-200'}`} type="text" id='phoneNumber' placeholder='Enter your number' {...register('phoneNumber')} />
                                </label>
                                {
                                    errors?.phoneNumber && <p className='text-red-500 text-sm'>{errors?.phoneNumber?.message}</p>
                                }
                            </div>
                            <div>
                                <label className='flex flex-col gap-1 w-70' htmlFor="password">
                                    <span className='font-medium'>Password</span>
                                    <input className={`border-2 px-3 py-2 rounded-sm placeholder:font-medium ${errors?.password?.message ? 'border-red-500' : 'border-gray-200'}`} type="password" id='password' placeholder='Enter your password' {...register('password')} />
                                </label>
                                {
                                    errors?.password && <p className='text-red-500 text-sm'>{errors?.password?.message}</p>
                                }
                            </div>
                            <div>
                                <label className='flex flex-col gap-1 w-70' htmlFor="confirmm_password">
                                    <span className='font-medium'>Confirm Password</span>
                                    <input className={`border-2 px-3 py-2 rounded-sm placeholder:font-medium ${errors?.confirmPassword?.message ? 'border-red-500' : 'border-gray-200'}`} type="password" id='confirmm_password' placeholder='Confirm your password' {...register('confirmPassword')} />
                                </label>
                                {
                                    errors?.confirmPassword && <p className='text-red-500 text-sm'>{errors?.confirmPassword?.message}</p>
                                }
                            </div>
                        </div>
                        <h3 className='text-xl font-semibold'>Gender</h3>
                        <div className='mt-4 mb-8'>
                            <div className='flex gap-25'>
                                <label className='flex gap-2' htmlFor="male">
                                    <input type="radio" value='male' id="male" {...register('gender')} />
                                    <span className='font-medium text-gray-700'>Male</span>
                                </label>
                                <label className='flex gap-2' htmlFor="female">
                                    <input type="radio" value='female' id="female" {...register('gender')} />
                                    <span className='font-medium text-gray-700'>Female</span>
                                </label>
                                <label className='flex gap-2' htmlFor="prefer not to say">
                                    <input type="radio" value='prefer not to say' id="prefer not to say" {...register('gender')} />
                                    <span className='font-medium text-gray-700'>Prefer not to say</span>
                                </label>
                            </div>
                            {
                                errors?.gender && <p className='text-red-500 text-sm'>{errors?.gender?.message}</p>
                            }
                        </div>
                        <button className='w-full p-2 text-white font-bold rounded-md bg-gradient-to-br from-[#73B5E3] to-[#9A5BB4] dark:bg-none dark:bg-black'>Register</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default React.memo(Register)
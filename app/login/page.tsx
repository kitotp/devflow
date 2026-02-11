'use client'

import React from 'react'
import { useForm } from 'react-hook-form'

const page = () => {

    const { register, handleSubmit } = useForm()

    return (
        <div className='h-screen bg-black justify-center items-center'>
            <form className='border border-white flex flex-col'>
                <label className='text-white'>Email</label>
                <input {...register("email")} type='email' className='border border-white'></input>
                <label className='text-white'>Password</label>
                <input {...register("password")} type='password' className='border border-white'></input>
            </form>
        </div>
    )
}

export default page
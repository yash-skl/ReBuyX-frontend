"use client";

import { useState } from "react";
import { Loader2, Lock, Mail, MessageSquare } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Link from "next/link";
import axios from 'axios'
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    const [input, setInput] = useState({
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            const res = await axios.post("http://localhost:8080/auth/login", input, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true
            });

            localStorage.setItem("token", res.data.token);
            console.log("Login success : =====> ", res.data);
            router.push("/");
        } catch (error: any) {
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput({ ...input, [e.target.name]: e.target.value })
    }

    return (
        <div>
            <div className='grid lg:grid-cols-2 min-h-screen bg-black text-white p-4'>
                {/* left side for the form */}
                <div className='flex flex-col justify-center items-center p-6 sm:p-12 border-r-2 border-[#00FF88]'>
                    <div className='w-full max-w-md space-y-8'>
                        <div className='text-center mb-8'>
                            <div className='flex flex-col items-center gap-2 group'>
                                <div className='size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
                                    <MessageSquare className='size-6 text-primary text-white' />
                                </div>
                                <h1 className='text-2xl font-bold mt-2 text-[#00FF88]'>Welcome Back</h1>
                                <p className="text-base-content/60 text-[#00FF88]">Sign In to your Account</p>
                            </div>
                        </div>
                        <form className="space-y-6"
                            onSubmit={submitHandler}>
                            <div className='form-control'>
                                <label className='label'>
                                    <span className='label-text font-medium text-[#00FF88]'>Email</span>
                                </label>
                                <div className='relative mt-1'>
                                    <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                                        <Mail className='size-5 text-[#00FF88]' />
                                    </div>
                                    <input
                                        type="email"
                                        className={`input input-bordered w-full pl-10 bg-gray-900  rounded-lg h-10 focus:ring-2 focus:ring-[#00FF88] focus:outline-none`}
                                        name="email"
                                        placeholder="Enter email"
                                        onChange={handleChange}
                                        value={input.email}
                                        id="" />
                                </div>
                            </div>

                            <div className='form-control'>
                                <label className='label'>
                                    <span className='label-text font-medium text-[#00FF88]'>Password</span>
                                </label>
                                <div className='relative mt-1'>
                                    <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                                        <Lock className='size-6 text-[#00FF88]' />
                                    </div>
                                    <input
                                        type="password"
                                        className={`input input-bordered w-full pl-10 bg-gray-900 rounded-lg h-10 focus:ring-2 focus:ring-[#00FF88]`}
                                        name="password"
                                        placeholder='Enter password'
                                        onChange={handleChange}
                                        value={input.password}
                                        id="" />
                                </div>
                            </div>
                            <div className="w-full flex justify-center">
                                <Button type='submit' disabled={loading} className='bg-[#00FF88] hover:bg-[#00ff62] hover:translate-y-[-1px] transition-all duration-300 text-black font-bold'>
                                    {loading ? <Loader2 className="animate-spin" /> : "Sign In"}
                                </Button>
                            </div>
                        </form>

                        <div className='text-center'>
                            <p className='text-base-content/60 text-[#00FF88]'>Don't have an Account ?{" "}</p>
                            <Link href="/auth/register" className='link link-primiary hover:text-[#00FF88]'>Sign up</Link>
                        </div>
                    </div>
                </div>

                {/* right side for the animation */}
                <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-blue-200 to-white">
                    <h1 className="text-black">Animation coming soon 🚀</h1>
                </div>
            </div>
        </div>
    )
}
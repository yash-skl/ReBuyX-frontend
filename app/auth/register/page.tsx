"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { Loader2, Mail, MessageSquare, User, UserKey } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [confirmPassword, setConfirmPassword] = useState("");

    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();

        if(confirmPassword != input.password) {
            alert("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post("http://localhost:8080/auth/register", input, {
                headers: {"Content-Type": "application/json"},
                withCredentials: true
            });

            router.push("/auth/login")
        } catch (error: any) {
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput({ ...input, [e.target.name]: e.target.value})
    }


    return (
        <div className="grid lg:grid-cols-2 min-h-screen bg-black text-white p-4">
            {/* left side for the form */}
            <div className="flex flex-col justify-center items-center p-6 sm:p-12 border-r-2 border-[#00FF88]">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center mb-8">
                        <div className="flex flex-col items-center gap-2 group">
                            <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <MessageSquare className="size-6 text-primary text-white" />
                            </div>
                            <h1 className="text-2xl font-bold mt-2 text-[#00FF88]">
                                Create Account
                            </h1>
                            <p className="text-base-content/60 text-[#00FF88]">
                                Let the Awesomeness begin
                            </p>
                        </div>
                    </div>
                    <form className="space-y-6"
                    onSubmit={submitHandler}>
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-[#00FF88]">
                                    Full Name
                                </span>
                            </label>
                            <div className="relative mt-1">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="size-6 text-[#00FF88]" />
                                </div>
                                <input
                                    type="text"
                                    className={`input input-bordered w-full pl-10 bg-gray-900 rounded-lg h-10`}
                                    name="name"
                                    onChange={handleChange}
                                    value={input.name}
                                    placeholder="Enter your fullname"
                                    id="" />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-[#00FF88]">
                                    Email
                                </span>
                            </label>
                            <div className="relative mt-1">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="size-6 text-[#00FF88]" />
                                </div>
                                <input
                                    type="text"
                                    className={`input input-bordered w-full pl-10 bg-gray-900 rounded-lg h-10`}
                                    name="email"
                                    onChange={handleChange}
                                    value={input.email}
                                    placeholder="Enter your email"
                                    id="" />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-[#00FF88]">
                                    Password
                                </span>
                            </label>
                            <div className="relative mt-1">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <UserKey className="size-6 text-[#00FF88]" />
                                </div>
                                <input
                                    type="password"
                                    className={`input input-bordered w-full pl-10 bg-gray-900 rounded-lg h-10`}
                                    name="password"
                                    onChange={handleChange}
                                    value={input.password}
                                    placeholder="enter password"
                                    id="" />

                                    <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center">

                                    </button>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium text-[#00FF88]">
                                    Confirm Password
                                </span>
                            </label>
                            <div className="relative mt-1">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <UserKey className="size-6 text-[#00FF88]" />
                                </div>
                                <input
                                    type="password"
                                    className={`input input-bordered w-full pl-10 bg-gray-900 rounded-lg h-10`}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    value={confirmPassword}
                                    placeholder="re-enter password"
                                    id="" />

                                    <button
                                    type="button"
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center">

                                    </button>
                            </div>
                        </div>

                        <div className="w-full flex justify-center">
                                <Button type='submit' disabled={loading} className='bg-[#00FF88] hover:bg-[#00ff62] hover:translate-y-[-1px] transition-all duration-300 text-black font-bold'>
                                    {loading ? <Loader2 className="animate-spin" /> : "Register"}
                                </Button>
                            </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
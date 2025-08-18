'use client'

import {Controller, useForm} from "react-hook-form"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {zodResolver} from "@hookform/resolvers/zod";
import {loginSchema} from "@/app/login/client-validations";
import {useState} from "react";
import {login} from "@/app/api/api-routes/auth";
import {toast} from "sonner";
import {Loader2} from "lucide-react";
import {useRouter} from "next/navigation";
import {Input} from "@/components/ui/input";

type LoginFormValues = {
    email: string
    password: string
    remember?: boolean
}

export interface LoginPayload {
    email: string;
    password: string;
}


export default function LoginForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false);
    const {
        register,
        handleSubmit,
        control,
        formState: { errors }
    } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema),})

    const onSubmit = async (data: LoginFormValues) => {
        try {
            setLoading(true);

            const payload: LoginPayload = {
                email: data.email,
                password: data.password,
            };

            const response = await login(payload);
            const token = response?.data?.data?.token;
            const id = response?.data?.data?.user?.id;
            const SlackToken = response?.data?.data?.user?.slack.id;
            toast.success((response.data.message), {
                style: {
                    background: '#31b600',
                    color: '#FFFFFF',
                },
                position: 'top-right',
            });

            if (token) {
                await fetch('/api/set-token', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({token, remember: data.remember, id, SlackToken}),
                });

                // console.log("Login success:", response.data);


               router.push('/');
            }

        } catch (error) {
            const err = error as { response: { data: { message: string } } };
            toast.error((err.response.data.message), {
                style: {
                    background: '#EF4444',
                    color: '#FFFFFF',
                },
                position: 'top-right',
            });
            console.error("Login failed:", error);

        } finally {
            setLoading(false);
        }
    };


    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[420px] mx-auto">

            <h2 className="mt-[20px] font-medium text-[28px] leading-[34px] tracking-[-0.01em] text-[#121212] text-center">
                {('Sign in to your account')}
            </h2>


            <Input
                disabled={loading}
                autoComplete={'on'}
                {...register("email")}
                className="mt-[24px]"
                placeholder={('Enter your email address')}
                type="email"
            />

            {errors.email && (
                <p className="text-sm text-red-500 mt-1">{(errors.email.message || "Error")}</p>
            )}

            <Input
                disabled={loading}
                autoComplete={'off'}
                {...register("password")}
                className="mt-[10px]"
                placeholder={('Enter your password')}
                type="password"
            />
            {errors.password && (
                <p className="text-sm text-red-500 mt-1">{t(errors.password.message || "Error")}</p>
            )}

            <div className="flex items-center justify-between mt-[10px]">
                <Controller
                    control={control}
                    name="remember"
                    defaultValue={false}
                    render={({ field }) => (
                        <CheckBoxUI
                            disabled={loading}
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            placeholder="Remember me"
                        />
                    )}
                />
                <Link href="/reset-password">
                    <div className="font-medium text-[14px] leading-[18px] tracking-[-0.01em] text-[#121212] text-cente">
                        {('Forgot password?')}
                    </div>
                </Link>
            </div>

            <Button
                disabled={loading}
                type="submit"
                className="mt-[24px] max-w-[420px] w-full h-[52px] gap-[10px] rounded-full px-[20px]
        bg-[radial-gradient(62.14%_62.14%_at_50.29%_100%,_#6F74FF_0%,_#3A41FE_100%)]
        font-medium text-[16px] leading-[20px] tracking-[-0.01em] text-white text-center cursor-pointer"
            >
                {loading ? <Loader2  className="!h-8 !w-8 animate-spin" /> : t('Sign in')}
            </Button>
            <div className="mt-[24px] flex items-center justify-center gap-[10px]">
                <div className="w-1/3 max-w-[133px] bg-[#EBEBEB] h-[1px]" />
                <div className="w-1/3 max-w-[133px] font-normal text-[16px] leading-[20px] tracking-[-0.01em] text-[#121212] text-center">
                    {('Or sign in with')}
                </div>
                <div className="w-1/3 max-w-[133px] bg-[#EBEBEB] h-[1px]" />
            </div>

            <div className="mt-[20px] font-normal text-[16px] leading-[20px] tracking-[-0.01em] text-[#6F6F6F] text-center">
                {('Don’t have an account?')}
                <Link href="/register">
                    <span className="font-medium text-[#3A41FE]"> {t('Create account')} </span>
                </Link>
            </div>
        </form>
    )
}

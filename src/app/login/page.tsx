'use client'
import LoginForm from "@/app/login/login-form";
export default function Login() {
    return (
        <div className=" min-h-[100dvh] flex items-center justify-center bg-gray-100 [overscroll-behavior:none] [touch-action:none]">
            <div className={'lg:w-1/2 w-full max-md:px-[12px]'}>
                <LoginForm/>
            </div>
        </div>
    );
}

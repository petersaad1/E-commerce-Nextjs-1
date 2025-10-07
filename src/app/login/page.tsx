"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import loginSchema, { LoginType } from "@/schema/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation"; // 👈 هنا أضفت useSearchParams
import { useTheme } from "@/Context/ThemeContext";
import { signIn } from "next-auth/react";

function Login() {
  const [IsLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams(); // 👈 قراءة الباراميتر من URL
  const redirect = searchParams.get("redirect") || "/"; // 👈 fallback لو مفيش redirect
  const { dark } = useTheme();

  const form = useForm<LoginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(values: LoginType) {
    setIsLoading(true);
    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        toast.error(result.error, {
          position: "top-center",
          duration: 2000,
        });
        setIsLoading(false);
        return;
      }

      if (result?.ok) {
        toast.success("Login successful", {
          position: "top-center",
          duration: 1000,
        });

        // Redirect to the intended page or home
        router.push(redirect);
        router.refresh(); // Refresh to update session state
      }
    } catch (error: unknown) {
      let errorMessage = "An unexpected error occurred";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      toast.error(errorMessage, {
        position: "top-center",
        duration: 2000,
      });
      setIsLoading(false);
    }
  }

  const inputClass = `border rounded-md transition-colors duration-200 ${
    dark
      ? "bg-slate-700 border-gray-600 text-white focus:border-green-400 focus:ring-green-400"
      : "bg-gray-100 border-gray-300 text-black focus:border-green-600 focus:ring-green-600"
  }`;

  const labelClass = `mb-1 font-medium ${
    dark ? "text-gray-200" : "text-gray-700"
  }`;

  return (
    <div
      className={`w-full md:w-1/2 mx-auto my-12 mt-[100px] md:mt-[140px] transition-colors duration-300 ${
        dark ? "bg-slate-900 text-white" : ""
      }`}
    >
      {/* نفس شكل الكونتينر بتاع الريجيستر */}
      <div
        className={`rounded-lg shadow-lg p-6 md:p-10 transition-colors duration-300 ${
          dark ? "bg-slate-800" : "bg-white"
        }`}
      >
        <h1
          className={`text-4xl text-center font-bold mb-6 ${
            dark ? "text-green-400" : "text-green-600"
          }`}
        >
          Login
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)} className="space-y-4">
            {/* Email Field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Email:</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="Email..."
                      {...field}
                      className={inputClass}
                    />
                  </FormControl>
                  <FormDescription></FormDescription>
                  <FormMessage className="text-red-600" />
                </FormItem>
              )}
            />

            {/* Password Field */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Password:</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Password..."
                      {...field}
                      className={inputClass}
                    />
                  </FormControl>
                  <FormDescription></FormDescription>
                  <FormMessage className="text-red-600" />
                </FormItem>
              )}
            />
            <div className="text-left mt-2">
              <button
                type="button"
                onClick={() => router.push("/ForgetPassword")}
                className={`text-sm font-medium underline transition-colors duration-200 cursor-pointer ${
                  dark
                    ? "text-green-400 hover:text-green-500"
                    : "text-green-600 hover:text-green-700"
                }`}
              >
                Forgot Password?
              </button>
            </div>

            {/* زرار بنفس شكل زرار Register */}
            <Button
              type="submit"
              className={`w-full py-3 font-semibold rounded-md transition-colors duration-200 flex justify-center items-center cursor-pointer ${
                dark
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              {IsLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}

export default Login;

"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { useLocation, useNavigate } from "react-router-dom"
import axios, { AxiosError } from "axios"
import { useState } from "react"

const FormSchema = z.object({
    pin: z.string().min(6, { message: "Your OTP must be 6 characters." }),
})

export function VerifyOtp() {
    const location = useLocation()
    const email = location.state?.email
    const navigate = useNavigate()

    const [message, setMessage] = useState("") // inline feedback
    const [isError, setIsError] = useState(false)

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: { pin: "" },
    })

    const onSubmit = async (data: z.infer<typeof FormSchema>) => {
        const otp = data.pin
        setMessage("") // reset previous message
        setIsError(false)

        try {
            const res = await axios.post("http://localhost:8080/public/verify-otp", {
                email,
                otp,
            })

            if (res.status === 200) {
                // OTP correct → redirect
                navigate("/reset-password", { state: { email } })
            }
        } catch (error) {
            const err = error as AxiosError
            if (err.response?.status === 400) {
                setMessage("Invalid OTP. Please try again.")
                setIsError(true)
            } else if (err.response?.status === 404) {
                setMessage("User not found.")
                setIsError(true)
            } else {
                setMessage("Something went wrong. Please try again.")
                setIsError(true)
            }
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="w-full max-w-md space-y-6"
                >
                    <FormField
                        control={form.control}
                        name="pin"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>One-Time Password</FormLabel>
                                <FormControl>
                                    <InputOTP maxLength={6} {...field}>
                                        <InputOTPGroup>
                                            <InputOTPSlot index={0} />
                                            <InputOTPSlot index={1} />
                                            <InputOTPSlot index={2} />
                                            <InputOTPSlot index={3} />
                                            <InputOTPSlot index={4} />
                                            <InputOTPSlot index={5} />
                                        </InputOTPGroup>
                                    </InputOTP>
                                </FormControl>
                                <FormDescription>
                                    Enter the OTP sent to your email
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {message && (
                        <p className={`text-sm ${isError ? "text-red-500" : "text-green-500"}`}>
                            {message}
                        </p>
                    )}

                    <Button type="submit" className="w-full">
                        Verify OTP
                    </Button>
                </form>
            </Form>
        </div>
    )
}

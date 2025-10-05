import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import axios, { AxiosError } from "axios"
import toast from "react-hot-toast"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ResetPassword() {
    const location = useLocation()
    const navigate = useNavigate()
    const email = location.state?.email

    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const handleResetPassword = async () => {
        if (!password || !confirmPassword) {
            toast.error("Please fill both fields")
            return
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match")
            return
        }

        console.log(email);

        try {
            const res = await axios.post("http://localhost:8080/public/reset-password", {
                email,
                newPassword: password
            })

            if (res.status === 200) {
                toast.success("Password reset successfully!")
                navigate("/")
            }
        } catch (error) {
            const err = error as AxiosError
            console.log(err);
            toast.error("Something went wrong")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle>Reset Password</CardTitle>
                    <CardDescription>Enter your new password</CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="password">New Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter new password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="flex-col gap-2">
                    <Button className="w-full" onClick={handleResetPassword}>
                        Reset Password
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
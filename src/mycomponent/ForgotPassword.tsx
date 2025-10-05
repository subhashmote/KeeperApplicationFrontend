import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios, { AxiosError } from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { Link, useNavigate } from "react-router-dom"

export function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const verifyEmail = async () => {
        try {
            const res = await axios.post(
                "http://localhost:8080/public/forgot-password",
                { email }
            );

            if (res.status === 200) {
                toast.success("OTP has been sent to your email. Please verify.");
                navigate("/verify-otp", { state: { email } });
            }
        } catch (error) {
            const err = error as AxiosError;

            if (err.response?.status === 404) {
                toast.error("User not found with this email.");
            } else {
                toast.error("Something went wrong. Please try again.");
                console.error("Forgot Password Error:", err);
            }
        }
    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <Card className="w-full max-w-sm">

                <CardHeader>
                    <CardTitle>Forgot Password</CardTitle>

                    <CardDescription>
                        Enter your email
                    </CardDescription>

                    {/* <CardAction>
                        <Link to="/sign-up">
                            <Button variant="link">Sign Up</Button>
                        </Link>
                    </CardAction> */}

                </CardHeader>

                <CardContent>
                    <form>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            {/* <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                    <Link
                                       to={'/forgot-password'}
                                        className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                    >
                                        Forgot your password?
                                    </Link>
                                </div>
                                <Input id="password" type="password" required onChange={(e) => setPassword(e.target.value)} />
                            </div> */}
                        </div>
                    </form>
                </CardContent>

                <CardFooter className="flex-col gap-2">
                    <Button className="w-full" onClick={verifyEmail}>
                        Forgot Password
                    </Button>
                </CardFooter>

            </Card>
        </div>

    )
}

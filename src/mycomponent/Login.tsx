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
import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { Link, useNavigate } from "react-router-dom"

export function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();


    const handleSubmit = async () => {
    try {
        const res = await axios.post("http://localhost:8080/public/login", {
            userNameOrEmail: email,
            password: password
        });

        if (res.data.token) {
            localStorage.setItem("token", res.data.token);
            toast.success("Login Successfully");
            navigate("/main");
        }
    } catch (err: any) {
        if (err.response) {
            const status = err.response.status;
            const message = err.response.data?.error;

            if (status === 401 && message === "Incorrect password") {
                toast.error("Password is incorrect");
            } else if (status === 404 && message === "Email not registered") {
                toast.error("Email not registered");
            } else {
                toast.error("Error in Login, Try Later");
            }
        } else {
            toast.error("Network error");
        }
    }
};



    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <Card className="w-full max-w-sm">

                <CardHeader>
                    <CardTitle>Login to your account</CardTitle>

                    <CardDescription>
                        Enter your email below to login to your account
                    </CardDescription>

                    <CardAction>
                        <Link to="/sign-up">
                            <Button variant="link">Sign Up</Button>
                        </Link>
                    </CardAction>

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
                            <div className="grid gap-2">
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
                            </div>
                        </div>
                    </form>
                </CardContent>

                <CardFooter className="flex-col gap-2">
                    <Button className="w-full" onClick={handleSubmit}>
                        Login
                    </Button>
                </CardFooter>

            </Card>
        </div>

    )
}

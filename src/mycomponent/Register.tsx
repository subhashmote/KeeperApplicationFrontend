import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

export function Register() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        mobile: "",
        enableSentiment: false,
    })

    const [loading, setLoading] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const { firstName, lastName, email, password, mobile } = formData
        if (!firstName || !lastName || !email || !password || !mobile) {
            alert("Please fill in all required fields")
            return
        }

        setLoading(true)
        try {
            const res = await axios.post(
                "http://localhost:8080/public/register",
                formData
            )
            console.log("✅ Registration successful:", res.data)
        } catch (err: any) {
            console.error("❌ Registration failed:", err.response?.data || err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <Card className="w-full max-w-md mx-auto mt-12 shadow-lg rounded-2xl">

                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">Sign Up</CardTitle>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                            <div>
                                <Label htmlFor="firstName">First Name</Label>
                                <Input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    placeholder="John"
                                    required
                                    value={formData.firstName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    placeholder="Doe"
                                    required
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <Label htmlFor="mobile">Mobile</Label>
                            <Input
                                id="mobile"
                                name="mobile"
                                type="text"
                                required
                                value={formData.mobile}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="enableSentiment"
                                name="enableSentiment"
                                checked={formData.enableSentiment}
                                onCheckedChange={(checked: boolean) =>
                                    setFormData(prev => ({ ...prev, enableSentiment: checked }))
                                }
                            />

                            <Label htmlFor="enableSentiment">Enable Sentiment Analysis</Label>
                        </div>

                        <CardFooter className="flex flex-col gap-3 mt-4">
                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? "Registering..." : "Register"}
                            </Button>
                            <p className="text-center text-sm text-gray-500">
                                Already have an account?{" "}
                                <Link to="/" className="text-blue-600 hover:underline">
                                    Login
                                </Link>
                            </p>
                        </CardFooter>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

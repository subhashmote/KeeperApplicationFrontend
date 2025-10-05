import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import axios from "axios"
import { toast } from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export function AddNote() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const navigate = useNavigate();

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    const token = localStorage.getItem("token")

    try {
      const res = await axios.post(
        "http://localhost:8080/journal",
        {
          title,
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (res.status === 201) {
        toast.success("Journal entry added successfully!") 
        setTitle("")
        setContent("")
        navigate("/main/my-notes")
      } else {
        toast.error("Failed to add journal entry.")
      }
    } catch (err: any) {
      
      if (err.response && err.response.data) {
        toast.error(err.response.data.message || "Something went wrong!")
      } else {
        toast.error("Network error or server not responding.")
      }
      console.error("Error adding note:", err)
    }
  }

  return (
    <div className="flex flex-col ">
      <h1 className="text-center font-bold text-xl ">Add Journal Entry</h1>
      <Card className="w-full max-w-lg mx-auto shadow-lg mt-6">
        <CardHeader>
          <CardTitle>Add a New Journal Entry</CardTitle>
          <CardDescription>
            Capture your thoughts, feelings, or experiences.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleAddNote}>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. A calm evening walk"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your thoughts here..."
                rows={5}
                required
              />
            </div>
          </CardContent>

          <CardFooter className="flex mt-3">
            <Button type="submit">Add Note</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}

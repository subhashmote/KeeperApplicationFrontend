import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-hot-toast";
import { Pagination } from "antd";

interface JournalEntry {
  id: string;
  title: string;
  content: string;
}

const MyNotes = () => {
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage] = useState(6);

  const token = localStorage.getItem("token");

  const fetchJournalEntries = async () => {
    try {
      const res = await axios.get("http://localhost:8080/journal", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJournalEntries(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch journal entries.");
    }
  };

  useEffect(() => {
    fetchJournalEntries();
  }, []);

  const handleEdit = (entry: JournalEntry) => {
    setEditingId(entry.id);
    setEditTitle(entry.title);
    setEditContent(entry.content);
  };

  const handleSave = async (id: string) => {
    try {
      await axios.put(
        `http://localhost:8080/journal/id/${id}`,
        { title: editTitle, content: editContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Entry updated!");
      setEditingId(null);
      fetchJournalEntries();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update entry.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:8080/journal/id/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Entry deleted!");
      setJournalEntries((prev) => prev.filter((entry) => entry.id !== id));
    } catch (err: any) {
      console.error(err);
      if (err.response?.status === 404) {
        toast.error("Entry not found.");
      } else {
        toast.error("Failed to delete entry.");
      }
    }
  };

 
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const currentEntries = journalEntries.slice(startIndex, endIndex);

  return (
    <div className="flex flex-col gap-6 justify-between">
      <h2 className="text-2xl font-bold ml-2">My Journal Entries</h2>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentEntries.map((entry) => (
          <Card key={entry.id} className="w-full shadow-lg">
            <CardHeader>
              <CardTitle>
                <Input
                  value={editingId === entry.id ? editTitle : entry.title}
                  onChange={(e) => setEditTitle(e.target.value)}
                  readOnly={editingId !== entry.id}
                  className="font-bold text-lg border-0 p-0 focus:ring-0 focus:border-0"
                />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={editingId === entry.id ? editContent : entry.content}
                onChange={(e) => setEditContent(e.target.value)}
                readOnly={editingId !== entry.id}
                rows={4}
                className="resize-none border-0 p-0 focus:ring-0 focus:border-0"
              />
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              {editingId === entry.id ? (
                <>
                  <Button variant="outline" onClick={() => setEditingId(null)} size="sm">
                    Cancel
                  </Button>
                  <Button onClick={() => handleSave(entry.id)} size="sm">
                    Save
                  </Button>
                </>
              ) : (
                <Button onClick={() => handleEdit(entry)} size="sm">
                  Edit
                </Button>
              )}
              <Button
                variant="destructive"
                onClick={() => handleDelete(entry.id)}
                size="sm"
              >
                Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Ant Design Pagination */}
      <div className="flex justify-center mt-6">
        <Pagination
          current={currentPage}
          pageSize={entriesPerPage}
          total={journalEntries.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false} // disable page size changer (optional)
        />
      </div>
    </div>
  );
};

export default MyNotes;

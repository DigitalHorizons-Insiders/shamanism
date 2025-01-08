"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface AskShaman {
  _id?: string;
  firstname?: string;
  lastname?: string;
  country?: string;
  city?: string;
  email?: string;
  question: string;
  answer?: string;
  createdAt?: string;
}

interface Filters {
  status: string;
  sortOrder: string;
  startDate: string;
  endDate: string;
}

// Separate InlineEditableAnswer into its own component
const InlineEditableAnswer = ({ 
  initialValue, 
  onSave,
  isSubmitting 
}: { 
  initialValue: string; 
  onSave: (value: string) => void;
  isSubmitting: boolean;
}) => {
  const [value, setValue] = useState(initialValue);
  const [hasChanged, setHasChanged] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLDivElement>) => {
    const newValue = e.target.innerText;
    setValue(newValue);
    setHasChanged(newValue.trim() !== initialValue.trim());
  };

  const handleSave = () => {
    if (value.trim() !== initialValue.trim()) {
      onSave(value);
      setHasChanged(false);
    }
  };

  return (
    <div className="space-y-2">
      <div
        contentEditable
        onInput={handleChange}
        className="outline-none rounded p-2 empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400 empty:before:italic"
        suppressContentEditableWarning
        data-placeholder="Click to add an answer..."
      >
        {initialValue}
      </div>
      {hasChanged && (
        <Button
          onClick={handleSave}
          disabled={isSubmitting}
          size="sm"
          variant="outline"
          className="mt-2"
        >
          {isSubmitting ? "Applying changes..." : "Apply changes"}
        </Button>
      )}
    </div>
  );
};

export default function AskDashboard() {
  const [questions, setQuestions] = useState<AskShaman[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({
    status: "all",
    sortOrder: "newest",
    startDate: "",
    endDate: ""
  });

  const fetchQuestions = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${process.env.BACKEND_BASE_URL}/qna`);
      if (response.status === 200) {
        let filteredQuestions = [...response.data];

        // Apply status filter
        if (filters.status === "answered") {
          filteredQuestions = filteredQuestions.filter(q => q.answer && q.answer.trim() !== "");
        } else if (filters.status === "unanswered") {
          filteredQuestions = filteredQuestions.filter(q => !q.answer || q.answer.trim() === "");
        }

        // Apply date filters
        if (filters.startDate) {
          filteredQuestions = filteredQuestions.filter(q => 
            new Date(q.createdAt || "") >= new Date(filters.startDate)
          );
        }
        if (filters.endDate) {
          filteredQuestions = filteredQuestions.filter(q => 
            new Date(q.createdAt || "") <= new Date(filters.endDate)
          );
        }

        // Apply sorting
        filteredQuestions.sort((a, b) => {
          const dateA = new Date(a.createdAt || "").getTime();
          const dateB = new Date(b.createdAt || "").getTime();
          return filters.sortOrder === "newest" ? dateB - dateA : dateA - dateB;
        });

        setQuestions(filteredQuestions);
      }
    } catch (error) {
      toast.error("Failed to fetch questions");
      console.error("Fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async (questionId: string, newAnswer: string) => {
    try {
      setSubmittingId(questionId);
      const response = await axios.put(
        `${process.env.BACKEND_BASE_URL}/qna/${questionId}`,
        { answer: newAnswer }
      );
      if (response.status === 200) {
        setQuestions(questions.map(question => 
          question._id === questionId 
            ? { ...question, answer: newAnswer }
            : question
        ));
        toast.success("Changes applied successfully");
      }
    } catch (error) {
      toast.error("Failed to apply changes");
      console.error("Submit error:", error);
    } finally {
      setSubmittingId(null);
    }
  };

  const deleteQuestion = async (questionId: string) => {
    try {
      setIsLoading(true);
      await axios.delete(`${process.env.BACKEND_BASE_URL}/qna/${questionId}`);
      setQuestions(prev => prev.filter(q => q._id !== questionId));
      toast.success("Question deleted successfully");
    } catch (error) {
      toast.error("Failed to delete question");
      console.error("Delete error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [filters]); // Re-fetch when filters change

  const handleFilterReset = () => {
    setFilters({
      status: "all",
      sortOrder: "newest",
      startDate: "",
      endDate: ""
    });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Questions Dashboard</h1>
        <p className="text-gray-600">Manage and respond to user questions</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-4">
        <div className="w-48">
          <Select
            value={filters.status}
            onValueChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Questions</SelectItem>
              <SelectItem value="answered">Answered</SelectItem>
              <SelectItem value="unanswered">Unanswered</SelectItem>
            </SelectContent>
          </Select>
        </div>

        

        <Input
          type="date"
          value={filters.startDate}
          onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
          className="w-48"
          placeholder="Start Date"
        />

      

        <Button 
          variant="outline"
          onClick={handleFilterReset}
          className="w-24"
        >
          Reset
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-4">Loading...</div>
      ) : questions.length === 0 ? (
        <div className="text-center py-4 text-gray-500">No questions available</div>
      ) : (
        <div className="space-y-4">
          {questions.map((question) => (
            <Card key={question._id} className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">
                      {question.firstname} {question.lastname}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {question.city}, {question.country}
                    </p>
                    <p className="text-sm italic text-gray-600">{question.email}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(question.createdAt || "").toLocaleDateString()}
                    </p>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => question._id && deleteQuestion(question._id)}
                  >
                    Delete
                  </Button>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-bold mb-2">Question:</p>
                  <p>{question.question}</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="font-bold mb-2">Answer:</p>
                  <InlineEditableAnswer
                    initialValue={question.answer || ""}
                    onSave={(newAnswer) => question._id && submitAnswer(question._id, newAnswer)}
                    isSubmitting={submittingId === question._id}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
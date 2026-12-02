"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import YearMonthSelector from "@/components/ui/YearMonthSelector";
import { useSession } from "next-auth/react";

// Types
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
  isAnswered: boolean;
}

interface QnaSearchFilter {
  isAnswered: string;
  month: string;
  year: string;
}

// InlineEditableAnswer Component
function InlineEditableAnswer({
  initialValue,
  onSave,
  isSubmitting,
}: {
  initialValue: string;
  onSave: (value: string) => void;
  isSubmitting: boolean;
}) {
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
        className="outline-none rounded p-2 min-h-[100px] bg-white empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400 empty:before:italic"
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
}

const validMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const initialFilters = {
  isAnswered: "false",
  month: validMonths[new Date().getMonth()],
  year: String(new Date().getFullYear()),
};

// Main Page Component
export default function Page() {
  const [questions, setQuestions] = useState<AskShaman[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<QnaSearchFilter>(initialFilters);
  const { data: session } = useSession();

  const fetchQuestions = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${process.env.BACKEND_BASE_URL}/qna/search`,
        filters
      );

      if (response.status === 200 && response.data.success) {
        setQuestions(response.data.data);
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
        `${process.env.BACKEND_BASE_URL}/qna/updateqna/${questionId}`,
        {
          answer: newAnswer,
          isAnswered: true,
        },
        {
          headers: {
            Authorization: `Bearer ${session?.user?.token || ""}`,
          },
        }
      );


      if (response.status === 200 && response.data.success) {
        await fetchQuestions();
        toast.success("Answer updated successfully");
      }
    } catch (error) {
      toast.error("Failed to update answer");
      console.error("Submit error:", error);
    } finally {
      setSubmittingId(null);
    }
  };

  const deleteQuestion = async (questionId: string) => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      setIsLoading(true);
      const response = await axios.delete(
        `${process.env.BACKEND_BASE_URL}/qna/deleteqna/${questionId}`
      );

      if (response.status === 200 && response.data.success) {
        await fetchQuestions();
        toast.success("Question deleted successfully");
      }
    } catch (error) {
      toast.error("Failed to delete question");
      console.error("Delete error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [filters]);

  return (
    <div className="px-6 pb-6 max-w-7xl mx-auto mt-14">
      <div className="mb-6 flex flex-wrap gap-4 items-center">
        <div className="w-48">
          <Select
            value={filters.isAnswered}
            onValueChange={(value) =>
              setFilters((prev) => ({
                ...prev,
                isAnswered: value,
              }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Answered</SelectItem>
              <SelectItem value="false">Unanswered</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <YearMonthSelector
          onSelection={({ year, month }) => {
            setFilters((prev) => ({
              ...prev,
              year,
              month,
            }));
          }}
          currentYear={filters.year}
          currentMonth={filters.month}
          disabled={false}
          showReset={true}
        />
      </div>

      {isLoading ? (
        <div className="text-center py-4">Loading...</div>
      ) : questions.length === 0 ? (
        <div className="text-center py-4 text-gray-500">
          No questions available
        </div>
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
                    <p className="text-sm italic text-gray-600">
                      {question.email}
                    </p>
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
                    onSave={(newAnswer) =>
                      question._id && submitAnswer(question._id, newAnswer)
                    }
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

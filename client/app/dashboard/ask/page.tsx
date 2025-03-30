"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import YearMonthSelector from "@/components/ui/YearMonthSelector";
import { useSession } from "next-auth/react";

// Import from our separated files
import {
  AskShaman,
  initialFilters,
  QnaSearchFilter,
  YearMonthSelection,
  InlineEditableAnswerProps,
} from "@/app/services/dashboard/ask/types";
import {
  searchQuestions,
  updateAnswer,
  deleteQuestion,
} from "@/app/services/dashboard/ask/askApi";

// InlineEditableAnswer Component
function InlineEditableAnswer({
  initialValue,
  onSave,
  isSubmitting,
}: InlineEditableAnswerProps) {
  const [value, setValue] = useState(initialValue);
  const [hasChanged, setHasChanged] = useState(false);

  // Update when initialValue changes
  useEffect(() => {
    setValue(initialValue);
    setHasChanged(false);
  }, [initialValue]);

  const handleChange = (e: React.ChangeEvent<HTMLDivElement>) => {
    const newValue = e.target.innerText;
    setValue(newValue);
    setHasChanged(newValue.trim() !== initialValue.trim());
  };

  const handleSave = () => {
    if (value.trim() !== initialValue.trim()) {
      onSave(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Allow submitting with Ctrl+Enter or Cmd+Enter
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (hasChanged && !isSubmitting) {
        handleSave();
      }
    }
  };

  return (
    <div className="space-y-2">
      <div
        contentEditable
        onInput={handleChange}
        onKeyDown={handleKeyDown}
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

export default function AskShamanPage() {
  const [questions, setQuestions] = useState<AskShaman[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [filters, setFilters] = useState<QnaSearchFilter>(initialFilters);
  const { data: session } = useSession();

  const fetchQuestions = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await searchQuestions(filters);
      setQuestions(data);
    } catch (error) {
      console.error("Error fetching questions:", error);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  const handleSubmitAnswer = async (questionId: string, newAnswer: string) => {
    setSubmittingId(questionId);
    try {
      const success = await updateAnswer(
        questionId,
        newAnswer,
        session?.user?.token || ""
      );

      if (success) {
        await fetchQuestions();
      }
    } catch (error) {
      console.error("Error submitting answer:", error);
    } finally {
      setSubmittingId(null);
    }
  };

  const handleDeleteQuestion = async (questionId: string) => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    setIsLoading(true);
    try {
      const success = await deleteQuestion(questionId);

      if (success) {
        await fetchQuestions();
      }
    } catch (error) {
      console.error("Error deleting question:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  const handleYearMonthSelection = (selection: YearMonthSelection) => {
    setFilters((prev) => ({
      ...prev,
      year: selection.year,
      month: selection.month,
    }));
  };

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
          onSelection={handleYearMonthSelection}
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
                    onClick={() =>
                      question._id && handleDeleteQuestion(question._id)
                    }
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
                      question._id &&
                      handleSubmitAnswer(question._id, newAnswer)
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

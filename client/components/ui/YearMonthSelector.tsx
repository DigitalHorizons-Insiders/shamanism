import React, { useState, useEffect, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

interface YearMonthSelectorProps {
  onSelection: (selection: {
    year: string;
    month: string;
    formatted: string;
  }) => void;
  currentYear?: string;
  currentMonth?: string;
  disabled?: boolean;
  showReset?: boolean;
}

const YearMonthSelector: React.FC<YearMonthSelectorProps> = ({
  onSelection,
  currentYear = String(new Date().getFullYear()),
  currentMonth = String(new Date().getMonth() + 1),
  disabled = false,
  showReset = true,
}) => {
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);

  // Fixed year range from 2024 to 2035
  const years = useMemo(() => {
    return Array.from(
      { length: 12 }, // 2035 - 2024 + 1 = 12 years
      (_, i) => (2024 + i).toString()
    );
  }, []);

  // Memoized months array
  const months = useMemo(() => [
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ], []);

  useEffect(() => {
    if (currentYear) setSelectedYear(currentYear);
    if (currentMonth) setSelectedMonth(currentMonth);
  }, [currentYear, currentMonth]);

  const formatSelection = (year: string, month: string) => {
    const monthString = month.padStart(2, "0");
    return {
      year,
      month: monthString,
      formatted: `${year}-${monthString}`,
    };
  };

  const handleYearChange = (year: string) => {
    setSelectedYear(year);
    onSelection(formatSelection(year, selectedMonth));
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    onSelection(formatSelection(selectedYear, month));
  };

  const handleReset = () => {
    const now = new Date();
    const currentYear = now.getFullYear().toString();
    const currentMonth = (now.getMonth() + 1).toString();
    setSelectedYear(currentYear);
    setSelectedMonth(currentMonth);
    onSelection(formatSelection(currentYear, currentMonth));
  };

  const getMonthLabel = (value: string) => {
    return months.find(month => month.value === value)?.label || "Select month";
  };

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <div className="flex items-center gap-2">
        <Calendar className="text-gray-500 w-4 h-4" />
        <div className="w-32">
          <Select
            value={selectedYear}
            onValueChange={handleYearChange}
            disabled={disabled}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-40">
          <Select
            value={selectedMonth}
            onValueChange={handleMonthChange}
            disabled={disabled}
          >
            <SelectTrigger className="w-full">
              <SelectValue>
                {getMonthLabel(selectedMonth)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {months.map((month) => (
                <SelectItem key={month.value} value={month.value}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {showReset && (
        <Button
          variant="outline"
          onClick={handleReset}
          size="sm"
          disabled={disabled}
          className="ml-2"
        >
          Reset
        </Button>
      )}
    </div>
  );
};

export default YearMonthSelector;
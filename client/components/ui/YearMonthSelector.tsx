import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface YearMonthSelectorProps {
  onSelection: (data: { year: string; month: string }) => void;
  currentYear: string;
  currentMonth: string;
  disabled: boolean;
  showReset: boolean;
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

const generateYearOptions = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 5; i <= currentYear + 1; i++) {
    years.push(i.toString());
  }
  return years;
};

const YearMonthSelector: React.FC<YearMonthSelectorProps> = ({
  onSelection,
  currentYear,
  currentMonth,
  disabled,
  showReset,
}) => {
  const handleYearChange = (year: string) => {
    onSelection({ year, month: currentMonth });
  };

  const handleMonthChange = (month: string) => {
    onSelection({ year: currentYear, month });
  };

  const handleReset = () => {
    const today = new Date();
    onSelection({
      year: today.getFullYear().toString(),
      month: validMonths[today.getMonth()],
    });
  };

  return (
    <div className="flex gap-4 items-center">
      <div className="w-32">
        <Select
          value={currentMonth}
          onValueChange={handleMonthChange}
          disabled={disabled}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            {validMonths.map((month) => (
              <SelectItem key={month} value={month}>
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="w-24">
        <Select
          value={currentYear}
          onValueChange={handleYearChange}
          disabled={disabled}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select year" />
          </SelectTrigger>
          <SelectContent>
            {generateYearOptions().map((year) => (
              <SelectItem key={year} value={year}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {showReset && (
        <button
          onClick={handleReset}
          disabled={disabled}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default YearMonthSelector;
import React, { useState, ChangeEvent, FormEvent } from "react";
import { X } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import axios from "axios";

interface SubscriptionStatus {
  message: string;
  type: "success" | "error" | "";
}

const NewsletterSubscriptionSticky: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<SubscriptionStatus>({
    message: "",
    type: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    // Email validation
    const emailRegex = /^[^\s@]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
      setStatus({
        message: "Please enter a valid gmail address",
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${process.env.BACKEND_BASE_URL}/subscribers/add_subscriber`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        setStatus({
          message: "Successfully subscribed! Thank you",
          type: "success",
        });
        setTimeout(() => {
          setIsVisible(false);
        }, 2000);
      }
    } catch (error) {
      setStatus({
        message:
          error instanceof Error
            ? error.message
            : "Subscription failed. Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed z-10 hidden md:block font-polysans bottom-0 left-0 border-none right-0 p-4 bg-gray-600 shadow-lg">
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-1/2 -translate-y-1/2 right-0 p-2 mr-2 rounded-full bg-gray-100 hover:bg-gray-200"
        aria-label="Close newsletter subscription"
      >
        <X size={16} />
      </button>
      <div
        className={`max-w-4xl ${
          status.type === "success" ? "hidden" : "block"
        } mx-auto relative`}
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center sm:flex-row gap-2"
        >
          <p className="text-xl mr-2 text-white">
            Subscribe to our newsletter for the latest updates
          </p>
          <input
            type="email"
            placeholder="Your Email Address"
            value={email}
            onChange={handleEmailChange}
            className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="px-6 py-2 rounded-sm bg-[#F2842D] hover:bg-[#F2842D] text-white roundedtransition-colors"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      </div>
      {status.message && (
        <Alert
          className={`mt-2 text-white ${
            status.type === "error" ? "text-red-500" : "text-green-500"
          } bg-transparent w-[50%] mx-auto text-center border-none font-normal`}
        >
          {status.message}
        </Alert>
      )}
    </div>
  );
};

export default NewsletterSubscriptionSticky;

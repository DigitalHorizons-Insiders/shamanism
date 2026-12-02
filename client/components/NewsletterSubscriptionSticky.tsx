import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import axios from "axios";
import { toast, Toaster } from "sonner";
import { MdOutlineCancel } from "react-icons/md";

export interface SubscriptionStatus {
  message: string;
  type: "success" | "error" | "";
}

const initialStatus: SubscriptionStatus = {
  message: "",
  type: "",
};

const NewsletterSubscriptionSticky: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<SubscriptionStatus>(initialStatus);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setEmail("");

    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      setStatus({
        message: "Please enter a valid email address",
        type: "error",
      });
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    toast.loading("Subscribing...");

    try {
      const response = await axios.post<{ message: string }>(
        `${process.env.BACKEND_BASE_URL}/subscribers/add_subscriber`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status !== 200) {
        toast.error("Subscription failed. Error: " + response?.data?.message);
      }
      setStatus({
        message:
          "The spirits have acknowledged your presence. Thank you for subscribing!",
        type: "success",
      });
      toast.dismiss();
      toast.success(
        "The spirits have acknowledged your presence. Thank you for subscribing!"
      );
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      setStatus({
        message: message || "Subscription failed. Please try again.",
        type: "error",
      });
      toast.dismiss();
      if (message === "Subscriber already exists") {
        toast.error("You are already subscribed to our newsletter.");
        return;
      }
      toast.error("Subscription failed. Please try again.");
    } finally {
      setIsSubmitting(false);
      toast.dismiss();
    }
  };

  useEffect(() => {
    if (status) {
      setTimeout(() => {
        setStatus(initialStatus);
      }, 2000);
    }
  }, [status]);

  if (!isVisible) return null;

  return (
    <div className="fixed z-10 hidden md:block font-primary bottom-0 left-0 border-none right-0 bg-gray-700 shadow-lg py-2">
      <Toaster
        expand={true}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-1/2 -translate-y-1/2 right-0 p-2 mr-2 "
        aria-label="Close newsletter subscription"
      >
        <MdOutlineCancel className="text-white w-6 h-6" size={16} />
      </button>
      <div
        className={`max-w-4xl ${status.type === "success" ? "hidden" : "block"
          } mx-auto relative`}
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center sm:flex-row gap-2"
        >
          <p className="text-base mr-2 text-white">
            Subscribe free to our newsletter for the latest updates
          </p>
          <input
            type="email"
            placeholder="Your Email Address"
            value={email}
            onChange={handleEmailChange}
            className="flex-1 px-4 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="px-6 py-1 rounded-sm bg-[#F2842D] hover:bg-[#F2842D] text-white roundedtransition-colors"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewsletterSubscriptionSticky;

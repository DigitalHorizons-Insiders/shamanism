"use client";

import { useState } from "react";
import axios from "axios";
import { LuSend } from "react-icons/lu";
import { toast, Toaster } from "sonner";
import { SubscriptionStatus } from "./NewsletterSubscriptionSticky";

const NewsletterSubscription = () => {
  const [email, setEmail] = useState("");
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [status, setStatus] = useState<SubscriptionStatus>({
    message: "",
    type: "",
  });

  const handleSubmit = async (): Promise<void> => {
    console.log("Submitting email:", email);

    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid gmail address");
      return;
    }

    setIsButtonDisabled(true);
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
      setEmail("");

      if (response.status !== 200) {
        toast.dismiss();
        toast.error("Subscription failed. Error: " + response?.data?.message);
      }
      toast.dismiss();
      toast.success(
        "The spirits have acknowledged your presence. Thank you for subscribing!"
      );
      setStatus({
        message:
          "The spirits have acknowledged your presence. Thank you for subscribing!",
        type: "success",
      });
    } catch (error) {
      toast.dismiss();
      toast.error("Subscription failed. Please try again.");
    } finally {
      setIsButtonDisabled(false);
      toast.dismiss();
    }
  };

  return (
    <div className="flex items-center relative">
      <Toaster
        expand={true}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />
      <input
        type="email"
        className="bg-white w-96 border rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder:font-inter placeholder:font-normal"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="absolute right-2 h-fit"
        onClick={handleSubmit}
        type="button"
        disabled={isButtonDisabled}
      >
        <LuSend />
      </button>
    </div>
  );
};

export default NewsletterSubscription;

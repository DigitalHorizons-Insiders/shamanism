"use client";

import { useState } from "react";
import { LuSend } from "react-icons/lu";
import { toast, Toaster } from "sonner";

// Import from separate type and API files
import { SubscriptionStatus, NewsletterSubscriptionProps } from "@/app/services/components/NewsletterSubscription/types";
import { subscribeToNewsletter } from "@/app/services/components/NewsletterSubscription/api";

const NewsletterSubscription: React.FC<NewsletterSubscriptionProps> = () => {
  const [email, setEmail] = useState<string>("");
  const [isButtonDisabled, setIsButtonDisabled] = useState<boolean>(false);
  const [status, setStatus] = useState<SubscriptionStatus>({
    message: "",
    type: "",
  });

  const handleSubmit = async (): Promise<void> => {
    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid gmail address");
      return;
    }

    setIsButtonDisabled(true);
    toast.loading("Subscribing...");

    try {
      const response = await subscribeToNewsletter(email);
      setEmail("");
      
      toast.dismiss();
      toast.success(
        "The spirits have acknowledged your presence. Thank you for subscribing!"
      );
      setStatus({
        message:
          "The spirits have acknowledged your presence. Thank you for subscribing!",
        type: "success",
      });
    } catch (error: any) {
      toast.dismiss();
      
      // Check for specific error about already subscribed
      if (
        error?.response?.data?.message &&
        error?.response?.data?.message === "Subscriber already exists"
      ) {
        toast.error("You are already subscribed to our newsletter.");
        return;
      }
      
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
        className="bg-white w-96 border rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder:font-secondary placeholder:font-normal"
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
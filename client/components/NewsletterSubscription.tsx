"use client";

import { useState } from "react";
import axios from "axios";
import { LuSend } from "react-icons/lu";
import {toast, Toaster} from "sonner";
import { SubscriptionStatus } from "./NewsletterSubscriptionSticky";

const Modal = ({
  message,
  onClose,
  type = "success",
}: {
  message: string;
  onClose: () => void;
  type?: "success" | "error";
}) => {
  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
      <div
        className={`bg-white p-8 rounded-xl shadow-2xl text-center w-80 max-w-md transition-all transform ${
          type === "success" ? "scale-100" : "scale-95"
        } animate-modal`}
      >
        <div className="flex justify-center mb-4">
          <div
            className={`${
              type === "success" ? "text-green-500" : "text-red-500"
            } text-6xl`}
          >
            {type === "success" ? (
              <span role="img" aria-label="feather">
                🪶
              </span>
            ) : (
              <span role="img" aria-label="storm">
                🌩️
              </span>
            )}
          </div>
        </div>
        <p className="text-xl font-semibold text-gray-800 mb-4">
          {type === "success"
            ? "The Spirits Have Spoken!"
            : "The Path is Clouded!"}
        </p>
        <p className="text-sm text-gray-600 mb-6">{message}</p>
        <button
          className={`px-6 py-3 text-white rounded-full transition-colors ${
            type === "success"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
          }`}
          onClick={onClose}
        >
          {type === "success"
            ? "Embrace the Journey"
            : "Reconnect with the Spirits"}
        </button>
      </div>
    </div>
  );
};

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
    const emailRegex = /^[^\s@]+@gmail\.com$/;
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
      toast.success("The spirits have acknowledged your presence. Thank you for subscribing!");
      setStatus({
        message: "The spirits have acknowledged your presence. Thank you for subscribing!",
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

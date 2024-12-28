"use client";

import { useState } from "react";
import axios from "axios";
import { LuSend } from "react-icons/lu";
import {toast, Toaster} from "sonner";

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
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error">("success");
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [showThankYouMessage, setShowThankYouMessage] = useState(false);

  const handleSubscribe = async () => {
    try {
      if (!email) {
        setMessage("Please enter an email address.");
        toast.error("Please enter an email address.");
        return;
      }

      setIsButtonDisabled(true);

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
        throw new Error(
          response.data.message || "Something went wrong. Please try again."
        );
      }

      setModalMessage(
        "The spirits have acknowledged your presence. Thank you for subscribing!"
      );
      setModalType("success");
      setShowModal(true);

      setShowThankYouMessage(true);
      setEmail("");

      setTimeout(() => {
        setShowThankYouMessage(false);
        setIsButtonDisabled(false);
      }, 3000);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setModalMessage(error.message || "Something went wrong.");
        setModalType("error");
        setShowModal(true);
      } else {
        setModalMessage("An unexpected error occurred.");
        setModalType("error");
        setShowModal(true);
      }

      setIsButtonDisabled(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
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
        onClick={handleSubscribe}
        type="button"
        disabled={isButtonDisabled}
      >
        <LuSend />
      </button>

      {showThankYouMessage && (
        <p className="mt-2 text-sm text-green-600 font-medium">
          Thank you for subscribing, {email}!
        </p>
      )}

      {message && <p className="mt-2 text-sm text-gray-600">{message}</p>}

      {showModal && (
        <Modal message={modalMessage} onClose={closeModal} type={modalType} />
      )}
    </div>
  );
};

export default NewsletterSubscription;

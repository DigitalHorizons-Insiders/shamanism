import React, { useState, ChangeEvent, FormEvent } from "react";
import { X } from "lucide-react";
import axios from "axios";
import { usePathname } from "next/navigation";
import { toast, Toaster } from "sonner";

interface SubscriptionStatus {
  message: string;
  type: "success" | "error" | "";
}

const NewsletterSubscriptionSticky: React.FC = () => {
  const pathname = usePathname();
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
      toast.error("Please enter a valid gmail address");
      return;
    }

    setIsSubmitting(true);
    toast.loading("Subscribing...");

    try {
      const response = await axios.post("/api/subscribe", { email });
      setStatus({
        message: "Subscribed successfully!",
        type: "success",
      });
      setEmail("");
      toast.success("Subscribed successfully!");
    } catch (error) {
      setStatus({
        message: "Subscription failed. Please try again.",
        type: "error",
      });
      toast.error("Subscription failed. Please try again.");
    } finally {
      setIsSubmitting(false);
      toast.dismiss();
    }
  };

  // Don't render the component if the URL contains /dashboard
  if (pathname.includes("/dashboard")) {
    return null;
  }

  if (!isVisible) return null;

  return (
    <div className="fixed z-10 hidden md:block font-polysans bottom-0 left-0 border-none right-0 p-4 bg-gray-600 shadow-lg">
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
    </div>
  );
};

export default NewsletterSubscriptionSticky;

import React from "react";

import Link from "next/link";
import { toast, Toaster } from "sonner";

import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";
import axios from "axios";

const footerLinks = {
  Home: "/",
  "Our Shamans": "/ourshamans",
  "Shamanic Wisdom": "/articles",
  "Ask The Shaman": "/ask",
  "Shamanic Retreats": "/retreats",
  "What's Hot": "/hot",
  "Shamanic Astrology": "/astrology",
};

const Footer = () => {
  const [isButtonDisabled, setIsButtonDisabled] =
    React.useState<boolean>(false);
  const [status, setStatus] = React.useState<{
    message: string;
    type: "success" | "error" | "";
  }>({
    message: "",
    type: "",
  });

  const [email, setEmail] = React.useState<string>("");

  const handleSubmit = async (): Promise<void> => {
    // Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid gmail address");
      return;
    }

    setEmail("");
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
    <>
      <Toaster
        expand={true}
        richColors
        position="top-center"
        toastOptions={{
          style: { height: "80px", width: "400px" },
        }}
      />
      <footer
        className="relative font-primary w-full flex flex-col justify-center bg-gray-100 min-h-[35rem] p-8 gap-[2rem]"
        id="newsletter-subscription"
      >
        <div className="relative flex w-full items-center justify-center">
        <div className="relative flex items-center w-full max-w-[420px]">
  <input
    type="text"
    placeholder="Enter your mail to subscribe. It's free"
    onChange={(e) => setEmail(e.target.value)}
    value={email}
    className="font-primary outline-none border-none rounded-full py-3 md:py-4 pr-16 md:pr-20 text-xs md:text-lg pl-3 md:pl-5 w-full bg-white"
  />
  <button
    className="absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full"
    disabled={isButtonDisabled}
    onClick={handleSubmit}
  >
    <img
      src={"/images/footer/sendIcon.png"}
      alt="sendIcon"
      className="h-8 w-8 md:h-12 md:w-12"
    />
  </button>
</div>
        </div>

        <div>
          <nav className="w-full mt-6 md:mt-12 mb-4 md:mb-9">
            <ul className="flex justify-center gap-12 md:gap-8 text-xs md:text-sm text-gray-600 flex-wrap">
              {Object.entries(footerLinks).map(([key, value]) => {
                return (
                  <li key={key} className="w-1/3 md:w-auto text-center">
                    <a
                      href={`${value}`}
                      className="hover:text-orange-500 transition-colors"
                    >
                      {key}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="mx-auto px-4 flex flex-col justify-between items-center">
          <div className="text-center list-none mb-[3rem]">
            <nav className="text-gray-500 text-sm">
              <li>
                <a href="tel:(0)20 7729 5454">(0)20 7729 5454</a>
              </li>
              <li>
                <a href="mailto:info@theshamanicpath.co.uk">
                  info@theshamanicpath.co.uk
                </a>
              </li>
              <li>
                <span>
                  233 Bethnal Green Road, London E2 6AB, United Kingdom
                </span>
              </li>
            </nav>
          </div>
{/* 
          <div className="flex gap-4 md:gap-11 mb-3">
            {[<FaFacebook />, <FaTwitter />, <FaYoutube />].map(
              (iconElement, index) => (
                <React.Fragment key={index}>{iconElement}</React.Fragment>
              )
            )}
          </div> */}


          <div className="flex gap-4 md:gap-11 mb-3">
  {[
    { icon: <FaFacebook />, url: "https://www.facebook.com/profile.php?id=61571187734848" },
    { icon: <FaTwitter />, url: "#" }, 
    { icon: <FaYoutube />, url: "#" },
    { icon: <FaInstagram />, url: "https://www.instagram.com/theshamanicpath0/" }
  ].map((social, index) => (
    <a 
      href={social.url}
      key={index}
      target="_blank" 
      rel="noopener noreferrer"
      className="text-gray-600 hover:text-orange-500 transition-colors text-xl md:text-2xl"
    >
      {social.icon}
    </a>
  ))}
</div>
          <div className="text-center text-gray-500 mt-4 text-xs md:text-sm px-4">
            <p>&copy; Copyright 2024 - Digital Horizons</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

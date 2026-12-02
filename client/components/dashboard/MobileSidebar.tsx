"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, LayoutDashboard, Users, Star } from "lucide-react";
import { signOut } from "next-auth/react";

interface ToggleProps {
  toggle: boolean;
  setToggle: React.Dispatch<React.SetStateAction<boolean>>;
}

export function MobileSidebar({ toggle, setToggle }: ToggleProps) {
  return (
    <div
      className={`fixed inset-0 z-50 font-montserrat bg-black bg-opacity-50 md:hidden transition-all duration-700 ease-in-out ${
        toggle ? "block" : "hidden"
      }`}
      onClick={() => setToggle(false)}
    >
      <div
        className={`w-64 bg-white text-black sm:hidden min-h-screen transform transition-all duration-300 ease-in-out ${
          toggle ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-5 flex-col h-full">
          <div className="p-6 bg-[#1A1A1D]  text-white">
            <h2 className="text-lg font-semibold">Admin Dashboard</h2>
          </div>
          <ScrollArea className="flex-1 px-3">
            <div className="space-y-4">
              <Button
                variant="ghost"
                className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
                asChild
              >
                <Link href="/dashboard">
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
                asChild
              >
                <Link href="/dashboard/magazines">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Magazines
                </Link>
              </Button>
              <Button
              variant="ghost"
              className="w-full hover:bg-white hover:bg-opacity-10 hover:text-white  justify-start"
              asChild
            >
              <Link href="/dashboard/astrology">
                <Star className="mr-2 h-4 w-4" />
                Astrology
              </Link>
            </Button>
              <Button
                variant="ghost"
                className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
                asChild
              >
                <Link href="/dashboard/ask">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Qna
                </Link>
              </Button>


              <Button
                variant="ghost"
                className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
                asChild
              >
                <Link href="/dashboard/hot">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Hot
                </Link>
              </Button>


              <Button
                variant="ghost"
                className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
                asChild
              >
                <Link href="/dashboard/editor">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Editor
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
                asChild
              >
                <Link href="/dashboard/users">
                  <Users className="mr-2 h-4 w-4" />
                  Users
                </Link>
              </Button>
            </div>
          </ScrollArea>
          <div className="p-4">
            {/** TODO */}
            <Button
              onClick={() => signOut()}
              variant="ghost"
              className="w-full justify-start hover:bg-[#1A1A1D] hover:text-white"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

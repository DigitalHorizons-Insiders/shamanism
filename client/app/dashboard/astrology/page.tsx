// "use client";

// import React, { useState, useEffect } from "react";
// import axios, { AxiosError } from "axios";
// import { useSession } from "next-auth/react";

// interface ZodiacSign {
//   _id: string;
//   name: string;
//   date: string;
//   symbol: string;
//   element: string;
//   traits: string[];
//   description: string;
// }


// interface EditFormData extends Omit<ZodiacSign, "traits"> {
//   traits: string;
// }

// interface ApiResponse {
//   data: ZodiacSign[];
//   message?: string;
// }

// const ZodiacManager: React.FC = () => {
//   const [signs, setSigns] = useState<ZodiacSign[]>([]);
//   const [editForm, setEditForm] = useState<EditFormData>({
//     _id: "",
//     name: "",
//     date: "",
//     symbol: "",
//     element: "",
//     traits: "",
//     description: "",
//   });
//   const [isEditing, setIsEditing] = useState(false);
//   const [error, setError] = useState<string>("");
//   const [currentDate, setCurrentDate] = useState<string>("");
//   const [currentMonth, setCurrentMonth] = useState<string>(""); // New state for current month
//   const { data: session } = useSession();
//   const [selectedMonth, setSelectedMonth] = useState<string>("");

//   const fetchSigns = async (): Promise<void> => {
//     try {
//       setError("");
//       const response = await axios.get<ApiResponse>(
//         `${process.env.BACKEND_BASE_URL}/astrology/zodiac-signs`
//       );
//       const signsData = response.data.data;
//       setSigns(signsData || []);
//     } catch (err) {
//       const error = err as AxiosError;
//       let errorMessage = "Failed to fetch zodiac signs";
//       if (
//         error.response?.data &&
//         typeof error.response.data === "object" &&
//         "message" in error.response.data
//       ) {
//         errorMessage = (error.response.data as { message: string }).message;
//       } else {
//         errorMessage = error.message || errorMessage;
//       }
//       setError(errorMessage);
//       console.error("Error fetching signs:", error);
//     }
//   };

//   useEffect(() => {
//     fetchSigns();
//   }, []);

//   useEffect(() => {
//     const updateDate = () => {
//       const now = new Date();
//       const formattedDate = now.toLocaleDateString("en-US", {
//         month: "short",
//         day: "numeric",
//         year: "numeric",
//       });
//       const month = now.toLocaleDateString("en-US", { month: "long" });
//       setCurrentDate(formattedDate);
//       setCurrentMonth(month); // Set the current month
//       setSelectedMonth(month); // Set the selected month to the current month
//     };
//     updateDate();
//   }, []);

//   const handleEdit = (sign: ZodiacSign): void => {
//     setIsEditing(true);
//     setError("");
//     setEditForm({
//       ...sign,
//       traits: sign.traits.join(", "),
//     });
//   };

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ): void => {
//     const { name, value } = e.target;
//     setEditForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ): Promise<void> => {
//     e.preventDefault();
//     try {
//       setError("");
//       if (!editForm.name || !editForm.date || !editForm.element) {
//         setError("Please fill in all required fields");
//         return;
//       }
//       const updatedSign = {
//         ...editForm,
//         traits: editForm.traits
//           .split(",")
//           .map((trait) => trait.trim())
//           .filter(Boolean),
//       };
//       const response = await axios.put<ApiResponse>(
//         `${process.env.BACKEND_BASE_URL}/astrology/zodiac-signs/${updatedSign._id}`,
//         updatedSign,
//         {
//           headers: {
//             Authorization: `Bearer ${session?.user?.token || ""}`,
//           },
//         }
//       );
//       if (response.status === 200) {
//         setIsEditing(false);
//         setEditForm({
//           _id: "",
//           name: "",
//           date: "",
//           symbol: "",
//           element: "",
//           traits: "",
//           description: "",
//         });
//         await fetchSigns();
//       }
//     } catch (err) {
//       const error = err as AxiosError<{ message: string }>;
//       const errorMessage =
//         error.response?.data?.message ||
//         error.message ||
//         "Failed to update zodiac sign";
//       setError(errorMessage);
//       console.error("Error updating sign:", error);
//     }
//   };

//   const handleCancel = (): void => {
//     setIsEditing(false);
//     setError("");
//     setEditForm({
//       _id: "",
//       name: "",
//       date: "",
//       symbol: "",
//       element: "",
//       traits: "",
//       description: "",
//     });
//   };

//   return (
//     <div className="relative">
//       {/* Current Date Display */}
//       <div className="fixed top-8 right-4 bg-white p-2 rounded-lg shadow-md text-sm text-gray-600">
//         {currentDate}
//       </div>

//       {/* Main Content Container */}
//       <div className="max-w-6xl mx-auto p-4">
//         {error && !isEditing && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
//             {error}
//           </div>
//         )}
//         <div className=" text-3xl py-4  ">{currentMonth} </div>
//         <ul className="space-y-12">
//           {signs.map((sign) => (
//             <li
//               key={sign._id}
//               className="bg-white p-4 rounded shadow space-y-2 font-secondary font-medium"
//             >
//               <h2 className="text-2xl font-primary text-orange-700">
//                 {sign.name}
//               </h2>
//               <p>
//                 <strong>Date Range:</strong> {sign.date}
//               </p>
//               <p>
//                 <strong>Symbol:</strong> {sign.symbol}
//               </p>
//               <p>
//                 <strong>Element:</strong> {sign.element}
//               </p>
//               <p>
//                 <strong>Traits:</strong> {sign.traits.join(", ")}
//               </p>
//               <p>
//                 <strong>Description:</strong> {sign.description}
//               </p>
//               <button
//                 onClick={() => handleEdit(sign)}
//                 className="bg-yellow-500 text-white px-4 py-2 rounded mt-2 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
//               >
//                 Edit
//               </button>
//             </li>
//           ))}
//         </ul>

//         {isEditing && (
//           <div
//             className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4"
//             onClick={(e) => {
//               if (e.target === e.currentTarget) handleCancel();
//             }}
//           >
//             <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//               {error && (
//                 <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-t-lg">
//                   {error}
//                 </div>
//               )}
//               <form onSubmit={handleSubmit} className="p-6">
//                 <div className="flex justify-between items-center mb-4">
//                   <h2 className="text-xl font-bold">{selectedMonth}</h2>
//                   <button
//                     type="button"
//                     onClick={handleCancel}
//                     className="text-gray-500 hover:text-gray-700"
//                   >
//                     ✕
//                   </button>
//                 </div>
//                 <div className="space-y-4">
//                   <div>
//                     <label className="block mb-1">Name *</label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={editForm.name}
//                       onChange={handleChange}
//                       className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block mb-1">Date Range *</label>
//                     <input
//                       type="text"
//                       name="date"
//                       value={editForm.date}
//                       onChange={handleChange}
//                       className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block mb-1">Symbol</label>
//                     <input
//                       type="text"
//                       name="symbol"
//                       value={editForm.symbol}
//                       onChange={handleChange}
//                       className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block mb-1">Element *</label>
//                     <input
//                       type="text"
//                       name="element"
//                       value={editForm.element}
//                       onChange={handleChange}
//                       className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label className="block mb-1">
//                       Traits (comma-separated)
//                     </label>
//                     <input
//                       type="text"
//                       name="traits"
//                       value={editForm.traits}
//                       onChange={handleChange}
//                       className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <div>
//                     <label className="block mb-1">Description</label>
//                     <textarea
//                       name="description"
//                       value={editForm.description}
//                       onChange={handleChange}
//                       className="border p-2 rounded w-full h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <div className="flex gap-2 pt-4">
//                     <button
//                       type="submit"
//                       className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//                     >
//                       Update Sign
//                     </button>
//                     <button
//                       type="button"
//                       onClick={handleCancel}
//                       className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex-1 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ZodiacManager;






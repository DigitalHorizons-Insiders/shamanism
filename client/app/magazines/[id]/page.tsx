"use client";

import { notFound } from "next/navigation";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import PageFlip from "react-pageflip";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface Magazine {
  _id: string;
  title: string;
  description: string;
  filePath: string;
  fileUrl: string;
  category: string;
  price: number | null;
  isActive: boolean;
  publishDate: string;
  coverImage: string;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export default function MagazinePage({ params }: { params: { id: string } }) {
  const { id } = React.use(params);

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pages, setPages] = useState<number[]>([]);

  useEffect(() => {
    const fetchPdf = async () => {
      try {
        const { data: magazines } = await axios.get<Magazine[]>(
          "http://localhost:8000/magazine/all/"
        );

        // const magazine = magazines.find((mag) => mag._id === id);
        // if (!magazine) {
        //   console.error(`Magazine with id ${id} not found`);
        //   notFound();
        //   return;
        // }

        const pdfResponse = await axios.get(
          `http://localhost:8000${magazines[0].fileUrl}`,
          {
            responseType: "arraybuffer",
          }
        );

        if (pdfResponse.status !== 200) {
          console.error(`Failed to fetch PDF: ${pdfResponse.status}`);
          notFound();
          return;
        }

        const pdfBlob = new Blob([pdfResponse.data], {
          type: "application/pdf",
        });

        const url = URL.createObjectURL(pdfBlob);
        setPdfUrl(url);
      } catch (error) {
        console.error("Error fetching magazine:", error);
        notFound();
      }
    };

    fetchPdf();
  }, [id]);

  const onLoadSuccess = ({ numPages }) => {
    console.log(numPages);
    const pageArray = Array.from({ length: numPages }, (_, index) => index + 1);
    console.log(pageArray);

    setPages(pageArray);
  };

  return (
    <div>
      {pdfUrl ? (
        <PageFlip className="flipbook" width={500} height={500}>
          <Document file={pdfUrl} onLoadSuccess={onLoadSuccess}>
            {pages.map((page) => (
              <div key={page}>
                <Page pageNumber={page} />
              </div>
            ))}
          </Document>
        </PageFlip>
      ) : (
        <p>Loading PDF...</p>
      )}
    </div>
  );
}

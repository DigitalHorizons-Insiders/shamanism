"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ClipLoader } from "react-spinners";
import { useSession } from "next-auth/react";
import { FaTrashAlt, FaEdit } from "react-icons/fa";
import { Maximize2, Minimize2 } from "lucide-react";
import debounce from "lodash/debounce";
import { Article, ArticleFormData } from "@/app/services/dashboard/getarticles/types";
import { articlesApi, setAuthToken, uploadFile } from "@/app/services/dashboard/getarticles/api";

// Enhanced FullScreen Editor Component with Auto-Save
interface FullScreenHtmlEditorProps {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onUpdate: () => Promise<void>;
  isLoading: boolean;
}

const FullScreenHtmlEditor: React.FC<FullScreenHtmlEditorProps> = ({
  value,
  onChange,
  onClose,
  onUpdate,
  isLoading,
}) => {
  // Create a debounced version of the complete update function
  const debouncedFullUpdate = useCallback(
    debounce(async (newContent: string) => {
      onChange(newContent); // Update parent state
      await onUpdate(); // This triggers handleUpdateSubmit which updates backend and frontend
    }, 1000),
    [onChange, onUpdate]
  );

  useEffect(() => {
    return () => {
      debouncedFullUpdate.cancel();
    };
  }, [debouncedFullUpdate]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    onChange(newContent); // Update immediately for smooth typing
    debouncedFullUpdate(newContent); // Trigger the full update after debounce
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col w-screen h-screen">
      <div className="flex justify-between items-center p-4 border-b border-slate-700">
        <div className="flex items-center gap-4">
          <Label className="text-xl font-semibold text-white">
            HTML Content Editor
            <span className="ml-2 text-sm font-normal text-gray-400">
              (Press ← to exit)
            </span>
          </Label>
          <Button
            variant="default"
            onClick={() => onUpdate()}
            disabled={isLoading}
            className="ml-4 bg-blue-600 hover:bg-blue-700"
          >
            {isLoading ? (
              <ClipLoader color="white" size={16} />
            ) : (
              "Apply changes"
            )}
          </Button>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
          className="flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700"
        >
          <Minimize2 className="w-4 h-4" />
          Exit Full Screen
        </Button>
      </div>
      <Textarea
        value={value}
        onChange={handleContentChange}
        className="flex-1 resize-none font-mono text-sm p-4 h-full border-0 focus-visible:ring-0 rounded-none bg-slate-800 text-white"
        style={{
          caretColor: "white",
          lineHeight: "1.6",
        }}
      />
    </div>
  );
};

// Article Card Component
interface ArticleCardProps {
  article: Article;
  onUpdate: (article: Article) => void;
  onDelete: (id: string) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onUpdate, onDelete }) => (
  <Card className="h-full flex flex-col">
    <CardHeader className="space-y-2">
      <div className="h-40 relative rounded-t-lg overflow-hidden">
        <img
          src={article.backgroundImageUrl || "/api/placeholder/400/320"}
          alt={article.heading}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-full text-xs">
          {article.category}
        </div>
      </div>
      <CardTitle className="text-lg line-clamp-2">{article.heading}</CardTitle>
      <p className="text-sm text-gray-500 line-clamp-2">{article.subHeading}</p>
    </CardHeader>
    <CardContent>
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full overflow-hidden">
          <img
            src={article.authorBookImgUrl || "/api/placeholder/32/32"}
            alt={article.author}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-sm font-medium">{article.author}</span>
      </div>
    </CardContent>
    <CardFooter className="mt-auto pt-4 flex justify-end space-x-2">
      <Button
        onClick={() => onUpdate(article)}
        variant="outline"
        size="sm"
        className="flex items-center gap-2"
      >
        <FaEdit className="w-4 h-4" /> Edit
      </Button>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="destructive"
            size="sm"
            className="flex items-center gap-2"
          >
            <FaTrashAlt className="w-4 h-4" /> Delete
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Article</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{article.heading}"? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => onDelete(article._id)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </CardFooter>
  </Card>
);

// Main ArticlesManagement Component
const ArticlesManagement: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [formData, setFormData] = useState<ArticleFormData>({
    heading: "",
    subHeading: "",
    author: "",
    authorInfo: "",
    category: "",
    backgroundImageUrl: "",
    authorBookImgUrl: "",
    content: "",
  });
  const [htmlContent, setHtmlContent] = useState("");
  const { data: session } = useSession();

  // Set auth token whenever session changes
  useEffect(() => {
    setAuthToken(session?.user?.token);
  }, [session]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && showUpdateDialog && !isFullScreen) {
        handleEnterFullScreen();
      }
    };

    if (showUpdateDialog) {
      window.addEventListener("keydown", handleKeyPress);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [showUpdateDialog, isFullScreen]);

  const fetchArticles = async (page: number) => {
    setLoading(true);
    try {
      const response = await articlesApi.getArticles(page, 6);
      setArticles(response.articles);
      setTotalPages(response.totalPages);
      setCurrentPage(page);
    } catch (error) {
      console.error("Error fetching articles:", error);
    }
    setLoading(false);
  };

  // Fetch a single article by ID
  const fetchArticleById = async (id: string) => {
    setLoading(true);
    try {
      const article = await articlesApi.getArticleById(id);
      return article;
    } catch (error) {
      console.error(`Error fetching article with ID ${id}:`, error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles(1);
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await articlesApi.deleteArticle(id);
      fetchArticles(currentPage);
    } catch (error) {
      console.error("Error deleting article:", error);
    }
  };

  const handleUpdate = (article: Article) => {
    setSelectedArticle(article);
    setFormData({
      heading: article.heading,
      subHeading: article.subHeading,
      author: article.author,
      authorInfo: article.authorInfo,
      category: article.category,
      backgroundImageUrl: article.backgroundImageUrl,
      authorBookImgUrl: article.authorBookImgUrl,
      content: article.content,
    });
    setHtmlContent(article.htmlContent);
    setShowUpdateDialog(true);
  };

  const handleUpdateSubmit = async (e: React.FormEvent | null = null) => {
    if (e) e.preventDefault();
    if (!selectedArticle) return;
    
    setLoading(true);
    try {
      const updatedData: ArticleFormData = {
        ...formData,
        htmlContent: htmlContent,
      };
      
      await articlesApi.updateArticle(selectedArticle._id, updatedData);

      if (!isFullScreen) {
        setShowUpdateDialog(false);
      }

      await fetchArticles(currentPage);
    } catch (error) {
      console.error("Error updating article:", error);
    }
    setLoading(false);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, field: keyof ArticleFormData) => {
    const file = e.target.files?.[0];
    if (file && session?.user?.token) {
      try {
        const fileUrl = await uploadFile(file, "article", session.user.token);
        setFormData((prev) => ({ ...prev, [field]: fileUrl }));
      } catch (error) {
        console.error(`Upload failed: ${error.message}`);
      }
    }
  };

  const handleInputChange = (field: keyof ArticleFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleExitFullScreen = () => {
    setIsFullScreen(false);
    setShowUpdateDialog(true);
  };

  const handleEnterFullScreen = () => {
    setShowUpdateDialog(false);
    setIsFullScreen(true);
  };

  return (
    <div className="p-4 mx-auto max-w-7xl space-y-8">
      <Card className="shadow-none border-none">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-xl">Articles Management</CardTitle>
            <div className="text-sm text-gray-500">
              Showing {articles.length} of {totalPages * 6} articles
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading && !isFullScreen ? (
            <div className="flex justify-center py-8">
              <ClipLoader />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard
                    key={article._id}
                    article={article}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                ))}
              </div>

              <div className="flex justify-center space-x-2 pt-4">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => fetchArticles(page)}
                      size="sm"
                    >
                      {page}
                    </Button>
                  )
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {!isFullScreen && (
        <Dialog
          open={showUpdateDialog}
          onOpenChange={(open) => {
            if (!isFullScreen) {
              setShowUpdateDialog(open);
            }
          }}
        >
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                Update Article
                <span className="ml-2 text-sm font-normal text-gray-400">
                  (Press → for full screen)
                </span>
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUpdateSubmit} className="space-y-6">
              <div>
                <Label>Background Image</Label>
                <Input
                  type="file"
                  onChange={(e) => handleFileChange(e, "backgroundImageUrl")}
                  className="mt-1"
                />
                {formData.backgroundImageUrl && (
                  <p className="text-sm text-blue-600 mt-1">
                    {formData.backgroundImageUrl}
                  </p>
                )}
              </div>

              <div>
                <Label>Heading</Label>
                <Input
                  value={formData.heading}
                  onChange={(e) => handleInputChange("heading", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Sub-heading</Label>
                <Input
                  value={formData.subHeading}
                  onChange={(e) =>
                    handleInputChange("subHeading", e.target.value)
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Category</Label>
                <Input
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Author</Label>
                <Input
                  value={formData.author}
                  onChange={(e) => handleInputChange("author", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Author Information</Label>
                <Textarea
                  value={formData.authorInfo}
                  onChange={(e) =>
                    handleInputChange("authorInfo", e.target.value)
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Author Book Image</Label>
                <Input
                  type="file"
                  onChange={(e) => handleFileChange(e, "authorBookImgUrl")}
                  className="mt-1"
                />
                {formData.authorBookImgUrl && (
                  <p className="text-sm text-blue-600 mt-1">
                    {formData.authorBookImgUrl}
                  </p>
                )}
              </div>

              <div>
                <Label>Articles Content</Label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => handleInputChange("content", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label>HTML Content</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleEnterFullScreen}
                    className="flex items-center gap-2"
                  >
                    <Maximize2 className="w-4 h-4" />
                    Full Screen
                  </Button>
                </div>
                <Textarea
                  value={htmlContent}
                  onChange={(e) => setHtmlContent(e.target.value)}
                  className="mt-1 min-h-[200px] font-mono text-sm"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowUpdateDialog(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <ClipLoader color="white" size={16} />
                  ) : (
                    "Update Article"
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Full Screen Editor */}
      {isFullScreen && (
        <FullScreenHtmlEditor
          value={htmlContent}
          onChange={setHtmlContent}
          onClose={handleExitFullScreen}
          onUpdate={handleUpdateSubmit}
          isLoading={loading}
        />
      )}
    </div>
  );
};

export default ArticlesManagement;
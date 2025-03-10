"use client"
import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { ClipLoader } from 'react-spinners';
import axios from 'axios';
import { useSession } from 'next-auth/react';
import { FaTrashAlt, FaEdit } from 'react-icons/fa';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Article {
    _id: string;
    heading: string;
    subHeading: string;
    author: string;
    authorInfo: string;
    category: string;
    backgroundImageUrl: string;
    authorBookImgUrl: string;
    htmlContent: string;
    content: string;
    month: number;
    year: number;
}

interface FormData {
    heading: string;
    subHeading: string;
    author: string;
    authorInfo: string;
    category: string;
    backgroundImageUrl: string;
    authorBookImgUrl: string;
    content: string;
    month: number;
    year: number;
}

const ArticleCard: React.FC<{
    article: Article;
    onUpdate: (article: Article) => void;
    onDelete: (id: string) => void;
}> = ({ article, onUpdate, onDelete }) => (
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
                    <Button variant="destructive" size="sm" className="flex items-center gap-2">
                        <FaTrashAlt className="w-4 h-4" /> Delete
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Article</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete "{article.heading}"? This action cannot be undone.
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

const ArticlesManagement: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
    const [showUpdateDialog, setShowUpdateDialog] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormData>({
        heading: '',
        subHeading: '',
        author: '',
        authorInfo: '',
        category: '',
        backgroundImageUrl: '',
        authorBookImgUrl: '',
        content: ''
    });
    const months = [
        { value: 1, label: 'January' },
        { value: 2, label: 'February' },
        { value: 3, label: 'March' },
        { value: 4, label: 'April' },
        { value: 5, label: 'May' },
        { value: 6, label: 'June' },
        { value: 7, label: 'July' },
        { value: 8, label: 'August' },
        { value: 9, label: 'September' },
        { value: 10, label: 'October' },
        { value: 11, label: 'November' },
        { value: 12, label: 'December' }
    ];

    const currentYear = new Date().getFullYear();
    const years = Array.from(
        { length: 10 },
        (_, i) => currentYear - 5 + i
    );

    const [htmlContent, setHtmlContent] = useState<string>('');
    const { data: session } = useSession();

    const fetchArticles = async (page: number): Promise<void> => {
        setLoading(true);
        try {
            const response = await axios.get<{ articles: Article[]; totalPages: number }>(
                `${process.env.BACKEND_BASE_URL}/articles/?page=${page}&limit=6`
            );
            setArticles(response.data.articles);
            setTotalPages(response.data.totalPages);
            setCurrentPage(page);
        } catch (error) {
            console.error('Error fetching articles:', error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchArticles(1);
    }, []);

    const handleDelete = async (id: string): Promise<void> => {
        try {
            await axios.delete(`${process.env.BACKEND_BASE_URL}/articles/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${session?.user?.token || ""}`,
                    },
                }
            );
            fetchArticles(currentPage);
        } catch (error) {
            console.error('Error deleting article:', error);
        }
    };

    const handleUpdate = (article: Article): void => {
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
            month: article.month,
            year: article.year
        });
        setHtmlContent(article.htmlContent);
        setShowUpdateDialog(true);
    };

    const handleUpdateSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        setLoading(true);
        try {
            const updatedData = {
                ...formData,
                htmlContent: htmlContent
            };
            await axios.put(`${process.env.BACKEND_BASE_URL}/articles/${selectedArticle?._id}`, updatedData,
                {
                    headers: {
                        Authorization: `Bearer ${session?.user?.token || ""}`,
                    },
                }
            );
            setShowUpdateDialog(false);
            fetchArticles(currentPage);
        } catch (error) {
            console.error('Error updating article:', error);
        }
        setLoading(false);
    };

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>, field: keyof FormData): Promise<void> => {
        const file = e.target.files?.[0];
        if (file) {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('type', 'article');

            try {
                const response = await fetch(`${process.env.BACKEND_BASE_URL}/file/upload`, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'text/event-stream',
                        Authorization: `Bearer ${session?.user?.token || ''}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const reader = response.body?.getReader();
                const decoder = new TextDecoder('utf-8');

                while (true) {
                    const { done, value } = await reader!.read();
                    if (done) break;

                    const chunk = decoder.decode(value, { stream: true });
                    const lines = chunk.split('\n\n');

                    for (const line of lines) {
                        if (line.startsWith('data: ')) {
                            const data = JSON.parse(line.slice(6));
                            if (data.status === 'complete') {
                                setFormData(prev => ({ ...prev, [field]: data.url }));
                                break;
                            } else if (data.status === 'error') {
                                console.error(data.message);
                            }
                        }
                    }
                }
            } catch (error) {
                console.error(`Upload failed: ${error instanceof Error ? error.message : error}`);
            }
        }
    };

    const handleInputChange = (field: keyof FormData, value: string): void => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleMonthChange = (value: string): void => {
        setFormData(prev => ({ ...prev, month: parseInt(value) }));
    };

    const handleYearChange = (value: string): void => {
        setFormData(prev => ({ ...prev, year: parseInt(value) }));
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
                    {loading ? (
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
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                    <Button
                                        key={page}
                                        variant={currentPage === page ? "default" : "outline"}
                                        onClick={() => fetchArticles(page)}
                                        size="sm"
                                    >
                                        {page}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Dialog open={showUpdateDialog} onOpenChange={setShowUpdateDialog}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Update Article</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleUpdateSubmit} className="space-y-6">
                        <div>
                            <Label>Background Image</Label>
                            <Input
                                type="file"
                                onChange={(e) => handleFileChange(e, 'backgroundImageUrl')}
                                className="mt-1"
                            />
                            {formData.backgroundImageUrl && (
                                <p className="text-sm text-blue-600 mt-1">{formData.backgroundImageUrl}</p>
                            )}
                        </div>

                        <div>
                            <Label>Heading</Label>
                            <Input
                                value={formData.heading}
                                onChange={(e) => handleInputChange('heading', e.target.value)}
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label>Sub-heading</Label>
                            <Input
                                value={formData.subHeading}
                                onChange={(e) => handleInputChange('subHeading', e.target.value)}
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label>Category</Label>
                            <Input
                                value={formData.category}
                                onChange={(e) => handleInputChange('category', e.target.value)}
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label>Author</Label>
                            <Input
                                value={formData.author}
                                onChange={(e) => handleInputChange('author', e.target.value)}
                                className="mt-1"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Month</Label>
                                <Select
                                    value={formData.month?.toString()}
                                    onValueChange={handleMonthChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select month" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {months.map((month) => (
                                            <SelectItem
                                                key={month.value}
                                                value={month.value.toString()}
                                            >
                                                {month.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Year</Label>
                                <Select
                                    value={formData.year?.toString()}
                                    onValueChange={handleYearChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select year" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {years.map((year) => (
                                            <SelectItem
                                                key={year}
                                                value={year.toString()}
                                            >
                                                {year}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div>
                            <Label>Author Information</Label>
                            <Textarea
                                value={formData.authorInfo}
                                onChange={(e) => handleInputChange('authorInfo', e.target.value)}
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label>Author Book Image</Label>
                            <Input
                                type="file"
                                onChange={(e) => handleFileChange(e, 'authorBookImgUrl')}
                                className="mt-1"
                            />
                            {formData.authorBookImgUrl && (
                                <p className="text-sm text-blue-600 mt-1">{formData.authorBookImgUrl}</p>
                            )}
                        </div>

                        <div>
                            <Label>Articles Content</Label>
                            <Textarea
                                value={formData.content}
                                onChange={(e) => handleInputChange('content', e.target.value)}
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <Label>HTML Content</Label>
                            <Textarea
                                value={htmlContent}
                                onChange={(e) => setHtmlContent(e.target.value)}
                                className="mt-1 min-h-[200px]"
                            />
                        </div>

                        <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={() => setShowUpdateDialog(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" disabled={loading}>
                                {loading ? <ClipLoader color="white" size={16} /> : "Update Article"}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ArticlesManagement;
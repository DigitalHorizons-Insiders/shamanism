"use client"
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { ItemCard } from './itemCard';
import { PostForm } from './postform';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Pencil, Trash2, ChevronDown, ChevronUp, X } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { Post } from './interface';

const months = [
 "January", "February", "March", "April", "May", "June" , "July", "August" , "September" , "October" , "November" , "December"
];

const years = ["2023", "2024", "2025", "2026", "2027"];

export default function Page() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [selectedPost, setSelectedPost] = useState<string | null>(null);
    const [editingPostId, setEditingPostId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [filters, setFilters] = useState({
        selectedMonth: "January",
        selectedYear: "2025",
    });
    const { data: session } = useSession();

    useEffect(() => {
        fetchPosts();
    }, [filters]);

    const fetchPosts = async () => {
        try {
            const queryParams = new URLSearchParams();
            queryParams.append('year', filters.selectedYear);
            queryParams.append('month', filters.selectedMonth);

            const response = await fetch(
                `${process.env.BACKEND_BASE_URL}/posts?${queryParams.toString()}`,
                {
                    headers: {
                        Authorization: `Bearer ${session?.user?.token || ""}`,
                    }
                }
            );
            if (!response.ok) throw new Error('Failed to fetch posts');
            const data = await response.json();
            setPosts(data);
        } catch (error) {
            setError('Failed to load retreats');
            console.error('Error:', error);
        }
    };

    const handleUpdate = async (post: Post) => {
        try {
            const response = await fetch(`${process.env.BACKEND_BASE_URL}/posts/${post._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.user?.token || ""}`,
                },
                body: JSON.stringify(post),
            });

            if (!response.ok) throw new Error('Failed to update post');
            
            await fetchPosts();
            setEditingPostId(null);
        } catch (error) {
            setError('Failed to update retreat');
            console.error('Error:', error);
        }
    };

    const handleDelete = async (postId: string) => {
        if (!confirm('Are you sure you want to delete this retreat?')) return;

        try {
            const response = await fetch(`${process.env.BACKEND_BASE_URL}/posts/${postId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${session?.user?.token || ""}`,
                },
            });

            if (!response.ok) throw new Error('Failed to delete post');
            await fetchPosts();
            setSelectedPost(null);
        } catch (error) {
            setError('Failed to delete retreat');
            console.error('Error:', error);
        }
    };

    return (
        <div className="h-full bg-gray-100">
            <div className="container mx-auto py-12 px-4 max-w-5xl">
                {error && (
                    <Alert variant="destructive" className="mb-6">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <div className="space-y-8">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
                        <div className="flex items-center space-x-4">
                            <Select
                                value={filters.selectedMonth}
                                onValueChange={(value) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        selectedMonth: value,
                                    }))
                                }
                            >
                                <SelectTrigger className="w-[140px] bg-white">
                                    <SelectValue placeholder="Select Month" />
                                </SelectTrigger>
                                <SelectContent>
                                    {months.map((month) => (
                                        <SelectItem key={month} value={month}>
                                            {month}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select
                                value={filters.selectedYear}
                                onValueChange={(value) =>
                                    setFilters((prev) => ({
                                        ...prev,
                                        selectedYear: value,
                                    }))
                                }
                            >
                                <SelectTrigger className="w-[120px] bg-white">
                                    <SelectValue placeholder="Select Year" />
                                </SelectTrigger>
                                <SelectContent>
                                    {years.map((year) => (
                                        <SelectItem key={year} value={year}>
                                            {year}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>


                    <div className="grid grid-cols-1 gap-6">
                        {posts.map((post) => (
                            <div
                                key={post._id}
                                className={`relative ${editingPostId === post._id ? 'h-[1000px]' : 'h-auto'}`}
                                style={{ perspective: '2000px' }}
                            >
                                <div
                                    className={`relative transition-all duration-500 w-full   ${
                                        editingPostId === post._id ? '[transform:rotateY(180deg)]' : ''
                                    }`}
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    <Card 
                                        className={`w-full  ${
                                            editingPostId === post._id ? 'absolute' : ''
                                        } border-0 shadow-sm hover:shadow-md transition-shadow duration-200`}
                                        style={{ backfaceVisibility: 'hidden' }}
                                    >
                                        <CardContent className="p-6">
                                            <div className="flex flex-col md:flex-row md:items-start gap-6">
                                                {post.coverImage && (
                                                    <img
                                                        src={post.coverImage}
                                                        alt={post.title}
                                                        className="w-full md:w-36 h-36 object-cover rounded bg-gray-100"
                                                    />
                                                )}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <div className="space-y-2">
                                                            <h3 className="text-xl font-light">{post.title}</h3>
                                                            
                                                            <p className="text-gray-700 text-sm line-clamp-2 max-w-xl">
                                                                {post.description}
                                                            </p>
                                                            <p className="text-sm text-gray-400 font-light">{post.month}-{post.year}</p>
                                                        </div>
                                                        <div className="flex space-x-2 ml-4">
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => setEditingPostId(post._id || null)}
                                                                className="border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                                            >
                                                                <Pencil className="w-4 h-4" />
                                                            </Button>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => post._id && handleDelete(post._id)}
                                                                className="border-red-200 hover:bg-red-50 text-red-600 hover:text-red-600"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    </div>

                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="mt-4"
                                                        onClick={() => setSelectedPost(
                                                            selectedPost === post._id ? null : post._id || null
                                                        )}
                                                    >
                                                        {selectedPost === post._id ? (
                                                            <ChevronUp className="w-4 h-4 mr-2" />
                                                        ) : (
                                                            <ChevronDown className="w-4 h-4 mr-2" />
                                                        )}
                                                        {selectedPost === post._id ? 'Hide Details' : 'Show Details'}
                                                    </Button>

                                                    
                                                </div>
                                                
                                            </div>
                                            {selectedPost === post._id && (
                                                        <div className="mt-6 border-t pt-6">
                                                            <h4 className="text-lg font-light mb-4">
                                                                Items ({post.sections.length})
                                                            </h4>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 xl:md:grid-cols-3 gap-4">
                                                                {post.sections.map((item, index) => (
                                                                    <ItemCard key={item.id || index} item={item} />
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                        </CardContent>
                                    </Card>

                                    <Card 
                                        className={`absolute top-0 w-full h-[1000px] border-0 shadow-lg [transform:rotateY(180deg)]`}
                                        style={{ backfaceVisibility: 'hidden' }}
                                    >
                                        <CardContent className="p-6">
                                            <div className="flex justify-between items-center mb-6">
                                                <h3 className="text-xl font-light">Edit Retreat</h3>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => setEditingPostId(null)}
                                                    className="text-gray-500"
                                                >
                                                    <X className="w-4 h-4" />
                                                </Button>
                                            </div>
                                            <PostForm
                                                initialData={post}
                                                onSubmit={handleUpdate}
                                                onCancel={() => setEditingPostId(null)}
                                            />
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
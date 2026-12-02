"use client"
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, X, ImagePlus } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { Item, Post } from '../editWhatshot/interface';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";



export default function PostForm() {
    const [post, setPost] = useState<Post>({
        month: "",
        year: "",
        title: "",
        description: "",
        body: "",
        coverImage: "",
        sections: [],
    });
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState<{ [key: string]: boolean }>({});
    const { data: session } = useSession();

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, itemIndex?: number) => {
        const file = e.target.files?.[0];
        if (file) {
            const loadingKey = itemIndex !== undefined ? `item-${itemIndex}` : 'main';
            setLoading(prev => ({ ...prev, [loadingKey]: true }));

            const formData = new FormData();
            formData.append('file', file);
            formData.append("type", "retreats");

            try {
                const response = await fetch(`${process.env.BACKEND_BASE_URL}/file/upload`, {
                    method: "POST",
                    body: formData,
                    headers: {
                        Accept: "text/event-stream",
                        Authorization: `Bearer ${session?.user?.token || ""}`,
                    },
                });

                if (!response.ok) {
                    throw new Error("Upload failed");
                }

                const reader = response.body?.getReader();
                const decoder = new TextDecoder("utf-8");

                while (true) {
                    const { done, value } = await reader!.read();
                    if (done) break;

                    const chunk = decoder.decode(value, { stream: true });
                    const lines = chunk.split("\n\n");

                    lines.forEach((line) => {
                        if (line.startsWith("data: ")) {
                            const data = JSON.parse(line.slice(6));
                            if (data.status === "complete") {
                                setLoading(prev => ({ ...prev, [loadingKey]: false }));

                                if (itemIndex !== undefined) {
                                    const newItems = [...items];
                                    newItems[itemIndex].image = data.url;
                                    setItems(newItems);
                                } else {
                                    setPost({ ...post, coverImage: data.url });
                                }
                            } else if (data.status === "error") {
                                setLoading(prev => ({ ...prev, [loadingKey]: false }));
                                console.log(data.message);
                            }
                        }
                    });
                }
            } catch (error) {
                setLoading(prev => ({ ...prev, [loadingKey]: false }));
                console.log(error instanceof Error ? error.message : "Upload failed");
            } finally {
                setLoading(prev => ({ ...prev, [loadingKey]: false }));
            }
        }
    };

    const addItem = () => {
        setItems([...items, {
            title: "",
            author: "",
            content: "",
            available: "",
            price: "",
            image: "",
        }]);
    };

    const removeItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        submit({ ...post, sections: items });
    };

    const submit = async (post: Post) => {
        try {
            const response = await fetch(`${process.env.BACKEND_BASE_URL}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${session?.user?.token || ""}`,
                },
                body: JSON.stringify(post),
            });

            if (!response.ok) throw new Error('Failed to post post');
            console.log('Post created successfully');
            setPost({
                month: "",
                year: "",
                title: "",
                description: "",
                body: "",
                coverImage: "",
                sections: [],
            })
            setItems([]);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 p-8">
            <div className="grid lg:grid-cols-2 gap-8">
                <Card className="shadow-none ">
                    <CardHeader>
                        <CardTitle className="text-3xl font-semibold text-gray-900 ">
                            Edit WhatsHot
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 ">
                        <div className="space-y-2">
                            <Label htmlFor="releaseMonth">Release Month</Label>
                            <Input
                                type="text"
                                id="releaseMonth"
                                value={post.month}
                                onChange={(e) => setPost({ ...post, month: e.target.value })}
                                className="focus:ring-1 focus:ring-gray-200 "
                                required
                            />

                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="releaseMonth">Release Year</Label>
                            <Input
                                type="text"
                                id="releaseMonth"
                                value={post.year}
                                onChange={(e) => setPost({ ...post, year: e.target.value })}
                                className="focus:ring-1 focus:ring-gray-200 "
                                required
                            />

                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                type="text"
                                id="title"
                                value={post.title}
                                onChange={(e) => setPost({ ...post, title: e.target.value })}
                                className="focus:ring-1 focus:ring-gray-200"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                value={post.description}
                                onChange={(e) => setPost({ ...post, description: e.target.value })}
                                className="min-h-[80px] focus:ring-1 focus:ring-gray-200"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Body</Label>
                            <Textarea
                                id="description"
                                value={post.body}
                                onChange={(e) => setPost({ ...post, body: e.target.value })}
                                className="min-h-[80px] focus:ring-1 focus:ring-gray-200"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Cover Image</Label>
                            <div className="mt-1 flex items-center space-x-4">
                                <div className="relative">
                                    {post.coverImage ? (
                                        <div className="relative group">
                                            <img
                                                src={post.coverImage}
                                                alt="Preview"
                                                className="w-40 h-40 object-cover rounded-lg"
                                            />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                                <Label
                                                    htmlFor="mainImage"
                                                    className="cursor-pointer text-white flex items-center space-x-2"
                                                >
                                                    <ImagePlus size={20} />
                                                    <span>Change</span>
                                                </Label>
                                            </div>
                                        </div>
                                    ) : (
                                        <Label
                                            htmlFor="mainImage"
                                            className="w-40 h-40 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 transition-colors"
                                        >
                                            <ImagePlus className="h-8 w-8 text-gray-400" />
                                            <span className="mt-2 text-sm text-gray-500">Upload Image</span>
                                        </Label>
                                    )}
                                    <input
                                        id="mainImage"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload(e)}
                                        className="hidden"
                                    />
                                </div>
                                {loading['main'] && (
                                    <Loader2 className="animate-spin h-5 w-5 text-black" />
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-semibold text-gray-900">Items</h3>
                        <Button
                            type="button"
                            onClick={addItem}
                            className="bg-black hover:bg-gray-800"
                        >
                            Add Item
                        </Button>
                    </div>

                    <ScrollArea className="h-[700px] pr-4">
                        <div className="space-y-6">
                            {items.map((item, index) => (
                                <Card key={index} className="relative border border-gray-100 shadow-sm">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-2 top-2"
                                        onClick={() => removeItem(index)}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                    <CardContent className="p-6 space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Item Name</Label>
                                                <Input
                                                    value={item.title}
                                                    onChange={(e) => {
                                                        const newItems = [...items];
                                                        newItems[index].title = e.target.value;
                                                        setItems(newItems);
                                                    }}
                                                    className="focus:ring-1 focus:ring-gray-200"
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <Label>Price</Label>
                                                <Input
                                                    value={item.price}
                                                    onChange={(e) => {
                                                        const newItems = [...items];
                                                        newItems[index].price = String(e.target.value);
                                                        setItems(newItems);
                                                    }}
                                                    className="focus:ring-1 focus:ring-gray-200"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Content</Label>
                                            <Textarea
                                                value={item.content}
                                                onChange={(e) => {
                                                    const newItems = [...items];
                                                    newItems[index].content = e.target.value;
                                                    setItems(newItems);
                                                }}
                                                className="focus:ring-1 focus:ring-gray-200"
                                                required
                                            />
                                        </div>


                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Author</Label>
                                                <Input
                                                    value={item.author}
                                                    onChange={(e) => {
                                                        const newItems = [...items];
                                                        newItems[index].author = e.target.value;
                                                        setItems(newItems);
                                                    }}
                                                    className="focus:ring-1 focus:ring-gray-200"
                                                    required
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <Label>Availability </Label>
                                                <Input
                                                    value={item.available}
                                                    onChange={(e) => {
                                                        const newItems = [...items];
                                                        newItems[index].available = e.target.value;
                                                        setItems(newItems);
                                                    }}
                                                    className="focus:ring-1 focus:ring-gray-200"
                                                    required
                                                />
                                            </div>
                                        </div>



                                        <div className="space-y-2">
                                            <Label>Item Image</Label>
                                            <div className="mt-1 flex items-center space-x-4">
                                                <div className="relative">
                                                    {item.image ? (
                                                        <div className="relative group">
                                                            <img
                                                                src={item.image}
                                                                alt="Preview"
                                                                className="w-32 h-32 object-cover rounded-lg"
                                                            />
                                                            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                                                <Label
                                                                    htmlFor={`itemImage-${index}`}
                                                                    className="cursor-pointer text-white flex items-center space-x-2"
                                                                >
                                                                    <ImagePlus size={20} />
                                                                    <span>Change</span>
                                                                </Label>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <Label
                                                            htmlFor={`itemImage-${index}`}
                                                            className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gray-400 transition-colors"
                                                        >
                                                            <ImagePlus className="h-6 w-6 text-gray-400" />
                                                            <span className="mt-2 text-sm text-gray-500">Upload</span>
                                                        </Label>
                                                    )}
                                                    <input
                                                        id={`itemImage-${index}`}
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => handleImageUpload(e, index)}
                                                        className="hidden"
                                                    />
                                                </div>
                                                {loading[`item-${index}`] && (
                                                    <Loader2 className="animate-spin h-5 w-5 text-black" />
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </ScrollArea>
                </div>
            </div>

            <Separator />

            <div className="flex justify-end space-x-4 pt-4">

                <Button type="submit" className="bg-black hover:bg-gray-800">
                    Create Retreat
                </Button>
            </div>
        </form>
    );
};
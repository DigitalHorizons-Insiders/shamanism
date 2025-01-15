"use client";

import React, { useState, useEffect } from 'react';
import { AlertCircle, Eye, ArrowUpDown } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Types
interface Section {
  title: string;
  author: string;
  content: string;
  image: string;
  available: string;
  price: string;
}

interface HotItem {
  id: number;
  month: string;
  year: string;
  title: string;
  description: string;
  body: string;
  sections: Section[];
  coverImage: string;
}

const AdminDashboard = () => {
  // State management
  const [items, setItems] = useState<HotItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<HotItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initialFormState: HotItem = {
    id: 0,
    month: '',
    year: '',
    title: '',
    description: '',
    body: '',
    sections: [],
    coverImage: ''
  };

  const [formData, setFormData] = useState<HotItem>(initialFormState);

  // Load initial data
  useEffect(() => {
    // Mock data - replace with your API call
    const mockData: HotItem[] = [
      {
        id: 1,
        month: 'January',
        year: '2024',
        title: 'Sample Post',
        description: 'Sample description',
        body: 'Sample body text',
        sections: [],
        coverImage: '/images/sample.jpg'
      }
    ];
    setItems(mockData);
  }, []);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle section changes
  const handleSectionChange = (index: number, field: keyof Section, value: string) => {
    setFormData(prev => {
      const newSections = [...prev.sections];
      newSections[index] = {
        ...newSections[index],
        [field]: value
      };
      return {
        ...prev,
        sections: newSections
      };
    });
  };

  // Add new section
  const addSection = () => {
    setFormData(prev => ({
      ...prev,
      sections: [...prev.sections, {
        title: '',
        author: '',
        content: '',
        image: '',
        available: '',
        price: ''
      }]
    }));
  };

  // Remove section
  const removeSection = (index: number) => {
    setFormData(prev => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== index)
    }));
  };

  // Form validation
  const validateForm = () => {
    const errors: string[] = [];
    if (!formData.title.trim()) errors.push("Title is required");
    if (!formData.month.trim()) errors.push("Month is required");
    if (!formData.year.trim()) errors.push("Year is required");
    
    return errors;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (errors.length > 0) {
      setError(errors.join(", "));
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (isEditing && selectedItem) {
        // Update existing item
        setItems(prev => prev.map(item => 
          item.id === selectedItem.id ? formData : item
        ));
      } else {
        // Create new item
        const newItem = {
          ...formData,
          id: Date.now()
        };
        setItems(prev => [...prev, newItem]);
      }

      setFormData(initialFormState);
      setSelectedItem(null);
      setIsEditing(false);
    } catch (err) {
      setError('Failed to save changes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Posts</h2>
          <button 
            onClick={() => {
              setIsEditing(false);
              setSelectedItem(null);
              setFormData(initialFormState);
            }}
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 mb-4"
            disabled={isLoading}
          >
            Create New Post
          </button>
          
          <div className="space-y-2">
            {items.map(item => (
              <div 
                key={item.id}
                className="p-3 border rounded-md hover:bg-gray-50 cursor-pointer"
                onClick={() => {
                  setSelectedItem(item);
                  setFormData(item);
                  setIsEditing(true);
                }}
              >
                <h3 className="font-medium">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.month} {item.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">
            {isEditing ? 'Edit Post' : 'Create New Post'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Month</label>
                <input
                  type="text"
                  name="month"
                  value={formData.month}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Year</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                disabled={isLoading}
              />
            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700">Body</label>
              <textarea
                name="body"
                value={formData.body}
                onChange={handleInputChange}
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                disabled={isLoading}
              />
            </div> */}

            <div>
              <label className="block text-sm font-medium text-gray-700">Cover Image URL</label>
              <input
                type="text"
                name="coverImage"
                value={formData.coverImage}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                disabled={isLoading}
              />
            </div>

            {/* Sections */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Items</h3>
                <button
                  type="button"
                  onClick={addSection}
                  className="bg-blue-600 text-white py-1 px-3 rounded-md hover:bg-blue-700"
                  disabled={isLoading}
                >
                  Add Items
                </button>
              </div>

              {formData.sections.map((section, index) => (
                <div key={index} className="border p-4 rounded-md space-y-3">
                  <div className="flex justify-between">
                    <h4 className="font-medium">Item {index + 1}</h4>
                    <button
                      type="button"
                      onClick={() => removeSection(index)}
                      className="text-red-600 hover:text-red-800"
                      disabled={isLoading}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Title</label>
                      <input
                        type="text"
                        value={section.title}
                        onChange={(e) => handleSectionChange(index, 'title', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        disabled={isLoading}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Author</label>
                      <input
                        type="text"
                        value={section.author}
                        onChange={(e) => handleSectionChange(index, 'author', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Content</label>
                    <textarea
                      value={section.content}
                      onChange={(e) => handleSectionChange(index, 'content', e.target.value)}
                      rows={3}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      disabled={isLoading}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Price</label>
                      <input
                        type="text"
                        value={section.price}
                        onChange={(e) => handleSectionChange(index, 'price', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        disabled={isLoading}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Image URL</label>
                      <input
                        type="text"
                        value={section.image}
                        onChange={(e) => handleSectionChange(index, 'image', e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">Available</label>
                    <input
                      type="text"
                      value={section.available}
                      onChange={(e) => handleSectionChange(index, 'available', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      disabled={isLoading}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Submit Buttons */}
            <div className="flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  setFormData(initialFormState);
                }}
                className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                disabled={isLoading}
              >
                {isEditing ? 'Update Post' : 'Create Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
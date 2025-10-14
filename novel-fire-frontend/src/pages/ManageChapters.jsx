/**
 * Manage Chapters Page
 * 
 * Allows authors to add, edit, delete, and reorder chapters for their books.
 * Includes a simple rich text editor for chapter content.
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBook, useBookChapters } from '../hooks/useBooks';
import { CardLoader } from '../components/Loader';

const ManageChapters = () => {
  const { bookId } = useParams();
  const { data: book, isLoading: bookLoading } = useBook(bookId);
  const { data: chapters = [], isLoading: chaptersLoading } = useBookChapters(bookId);
  
  const [showAddChapter, setShowAddChapter] = useState(false);
  const [editingChapter, setEditingChapter] = useState(null);
  const [chapterData, setChapterData] = useState({
    title: '',
    content: '',
    order: 1
  });

  const isLoading = bookLoading || chaptersLoading;

  useEffect(() => {
    if (chapters.length > 0 && !editingChapter) {
      setChapterData(prev => ({
        ...prev,
        order: Math.max(...chapters.map(ch => ch.order || 0)) + 1
      }));
    }
  }, [chapters, editingChapter]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setChapterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!chapterData.title.trim() || !chapterData.content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    try {
      if (editingChapter) {
        // TODO: Update chapter API call
        console.log('Update chapter:', editingChapter.id, chapterData);
      } else {
        // TODO: Create chapter API call
        console.log('Create chapter for book:', bookId, chapterData);
      }
      
      // Reset form
      setChapterData({ title: '', content: '', order: chapters.length + 1 });
      setShowAddChapter(false);
      setEditingChapter(null);
    } catch (error) {
      console.error('Error saving chapter:', error);
    }
  };

  const handleEditChapter = (chapter) => {
    setEditingChapter(chapter);
    setChapterData({
      title: chapter.title,
      content: chapter.content,
      order: chapter.order
    });
    setShowAddChapter(true);
  };

  const handleDeleteChapter = async (chapterId) => {
    if (window.confirm('Are you sure you want to delete this chapter?')) {
      try {
        // TODO: Delete chapter API call
        console.log('Delete chapter:', chapterId);
      } catch (error) {
        console.error('Error deleting chapter:', error);
      }
    }
  };

  const cancelEditing = () => {
    setChapterData({ title: '', content: '', order: chapters.length + 1 });
    setShowAddChapter(false);
    setEditingChapter(null);
  };

  if (isLoading) {
    return <CardLoader text="Loading chapter management..." />;
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Book not found</h1>
          <Link to="/my-books" className="text-blue-600 hover:text-blue-500">
            Return to My Books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white shadow rounded-lg mb-6">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Manage Chapters</h1>
                <p className="mt-1 text-sm text-gray-600">
                  <Link to={`/book/${book._id}`} className="text-blue-600 hover:text-blue-500">
                    {book.title}
                  </Link>
                  {' '} by {book.author}
                </p>
              </div>
              <div className="flex space-x-3">
                <Link
                  to={`/book/${book._id}`}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  View Book
                </Link>
                <button
                  onClick={() => setShowAddChapter(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Add Chapter
                </button>
              </div>
            </div>
          </div>

          {/* Book Stats */}
          <div className="px-6 py-4">
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <span>{chapters.length} chapters</span>
              <span>Created {new Date(book.createdAt).toLocaleDateString()}</span>
              <span>{book.genres?.join(', ')}</span>
            </div>
          </div>
        </div>

        {/* Add/Edit Chapter Form */}
        {showAddChapter && (
          <div className="bg-white shadow rounded-lg mb-6">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">
                {editingChapter ? 'Edit Chapter' : 'Add New Chapter'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Chapter Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Chapter 1: The Beginning"
                    value={chapterData.title}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="order" className="block text-sm font-medium text-gray-700">
                    Chapter Order
                  </label>
                  <input
                    type="number"
                    id="order"
                    name="order"
                    min="1"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    value={chapterData.order}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
                  Chapter Content
                </label>
                <textarea
                  id="content"
                  name="content"
                  rows={12}
                  required
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Write your chapter content here..."
                  value={chapterData.content}
                  onChange={handleInputChange}
                />
                <p className="mt-1 text-sm text-gray-500">
                  {chapterData.content.length} characters
                </p>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  {editingChapter ? 'Update Chapter' : 'Add Chapter'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Chapters List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Chapters</h2>
          </div>
          
          {chapters.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No chapters yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by adding your first chapter.
              </p>
              <div className="mt-6">
                <button
                  onClick={() => setShowAddChapter(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add First Chapter
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {chapters.map((chapter, index) => (
                <div key={chapter._id || index} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Chapter {chapter.order} • Created {new Date(chapter.createdAt || Date.now()).toLocaleDateString()}
                      </p>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                        {chapter.content?.substring(0, 200)}...
                      </p>
                    </div>
                    <div className="ml-4 flex space-x-2">
                      <button
                        onClick={() => handleEditChapter(chapter)}
                        className="px-3 py-1 text-sm text-blue-600 bg-blue-50 rounded hover:bg-blue-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteChapter(chapter._id)}
                        className="px-3 py-1 text-sm text-red-600 bg-red-50 rounded hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageChapters;
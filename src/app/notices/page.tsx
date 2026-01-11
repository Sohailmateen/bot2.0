'use client'
import React, { useState } from 'react';
import { Plus, X, Calendar, Tag, Search, Edit2, Trash2 } from 'lucide-react';

export default function NoticeBoard() {
  const [notices, setNotices] = useState<any[]>([
    {
      id: 1,
      title: 'Mid-Term Examination Schedule',
      content: 'Mid-term exams will be held from December 10-20, 2025. Please check your department notice boards for detailed timetables.',
      category: 'Academic',
      date: '2025-11-25',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Cultural Fest Registration Open',
      content: 'Register for the annual cultural fest "Euphoria 2025" by December 5th. Visit the student activities center for more details.',
      category: 'Events',
      date: '2025-11-20',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Library Extended Hours',
      content: 'The library will remain open 24/7 during exam weeks. Valid student ID required for entry after 10 PM.',
      category: 'Facilities',
      date: '2025-11-15',
      priority: 'low'
    },
    {
      id:4,
      title: 'Major Project Review',
      content: 'All final year students must submit their major project reports by December 29 2025, for review and evaluation.',
      category: 'Academic',
      date: '2025-11-28',
      priority: 'high'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [formData, setFormData] = useState({
    
    title: '',
    content: '',
    category: 'Academic',
    priority: 'medium'
  });

  const categories = ['All', 'Academic', 'Events', 'Facilities', 'Sports', 'Announcements'];

  const handleSubmit = () => {
    if (!formData.title || !formData.content) return;
    
    if (editingNotice) {
      setNotices(notices.map(n => 
        n.id === editingNotice
          ? { ...formData, id: n.id, date: n.date }
          : n
      ));
    } else {
      const newNotice = {
        ...formData,
        id: Date.now(),
        date: new Date().toISOString().split('T')[0]
      };
      setNotices([newNotice, ...notices]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', category: 'Academic', priority: 'medium' });
    setEditingNotice(null);
    setShowModal(false);
  };

  const handleEdit = (notice: any) => {
    setEditingNotice(notice);
    setFormData({
      title: notice.title,
      content: notice.content,
      category: notice.category,
      priority: notice.priority
    });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    setNotices(notices.filter(n => n.id !== id));
  };

  const filteredNotices = notices.filter((notice: any) => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || notice.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900">College Notice Board</h1>
              <p className="text-gray-600 mt-1">Stay updated with latest announcements</p>
            </div>
            
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search notices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Notices Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotices.map((notice: any) => (
            <div key={notice.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-5">
              <div className="flex justify-between items-start mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(notice.priority)}`}>
                  {notice.priority.toUpperCase()}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(notice)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    
                  </button>
                  <button
                    onClick={() => handleDelete(notice.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    
                  </button>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{notice.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{notice.content}</p>
              
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Tag size={14} />
                  <span>{notice.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{notice.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredNotices.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No notices found</p>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingNotice ? 'Edit Notice' : 'Add New Notice'}
                </h2>
                <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                  <textarea
                    rows={4}
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({...formData, priority: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={resetForm}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  {editingNotice ? 'Update' : 'Add'} Notice
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
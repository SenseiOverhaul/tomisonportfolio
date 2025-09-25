import React, { useState, useEffect } from 'react';
import Navbar from './navbar';
import Footer from './footer';

const BlogAdmin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'development',
    tags: '',
    readTime: '',
    published: true
  });

  // Replace this with your actual password
  const ADMIN_PASSWORD = '1999'; // Change this to your preferred password

  useEffect(() => {
    // Check if user is already authenticated
    const isAuth = sessionStorage.getItem('adminAuth') === 'true';
    setIsAuthenticated(isAuth);
    
    if (isAuth) {
      loadPosts();
    }
  }, []);

  const loadPosts = () => {
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  };

  useEffect(() => {
    if (isAuthenticated && posts.length > 0) {
      localStorage.setItem('blogPosts', JSON.stringify(posts));
    }
  }, [posts, isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('adminAuth', 'true');
      setLoginError('');
      loadPosts();
    } else {
      setLoginError('Invalid password. Access denied.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('adminAuth');
    setPassword('');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newPost = {
      id: editingPost ? editingPost.id : Date.now(),
      ...formData,
      slug: generateSlug(formData.title),
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      date: editingPost ? editingPost.date : new Date().toISOString().split('T')[0],
      author: 'Your Name' // Replace with your actual name
    };

    if (editingPost) {
      setPosts(prev => prev.map(post => post.id === editingPost.id ? newPost : post));
    } else {
      setPosts(prev => [newPost, ...prev]);
    }

    // Reset form
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      category: 'development',
      tags: '',
      readTime: '',
      published: true
    });
    setShowForm(false);
    setEditingPost(null);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      category: post.category,
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
      readTime: post.readTime,
      published: post.published
    });
    setShowForm(true);
  };

  const handleDelete = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setPosts(prev => prev.filter(post => post.id !== postId));
    }
  };

  const togglePublished = (postId) => {
    setPosts(prev => prev.map(post => 
      post.id === postId ? { ...post, published: !post.published } : post
    ));
  };

  const exportPosts = () => {
    const dataStr = JSON.stringify({ posts }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'blogPosts.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#000000',
    color: '#ffffff',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '120px 24px 80px',
  };

  const loginContainerStyle = {
    maxWidth: '400px',
    margin: '0 auto',
    padding: '60px 0',
  };

  const loginFormStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '40px',
    borderRadius: '16px',
    border: '1px solid rgba(0, 255, 136, 0.3)',
    textAlign: 'center',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '60px',
  };

  const titleStyle = {
    fontSize: '48px',
    fontWeight: '700',
    color: '#00ff88',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '2px',
    marginBottom: '16px',
    textShadow: '0 0 20px rgba(0, 255, 136, 0.6)',
  };

  const loginTitleStyle = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#00ff88',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '2px',
    marginBottom: '24px',
    textShadow: '0 0 20px rgba(0, 255, 136, 0.6)',
  };

  const buttonStyle = {
    backgroundColor: '#00ff88',
    color: '#000000',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: '"Orbitron", monospace',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginRight: '12px',
    marginBottom: '12px',
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: 'transparent',
    color: '#00ff88',
    border: '2px solid #00ff88',
  };

  const dangerButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#ff4444',
    color: '#ffffff',
  };

  const formStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '40px',
    borderRadius: '16px',
    border: '1px solid rgba(0, 255, 136, 0.3)',
    marginBottom: '40px',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    color: '#ffffff',
    fontSize: '14px',
    fontFamily: '"Orbitron", monospace',
    marginBottom: '16px',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const passwordInputStyle = {
    ...inputStyle,
    marginBottom: '24px',
    textAlign: 'center',
    fontSize: '16px',
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '120px',
    resize: 'vertical',
    fontFamily: 'monospace',
  };

  const contentTextareaStyle = {
    ...textareaStyle,
    minHeight: '300px',
  };

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer',
  };

  const postCardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '20px',
  };

  const postTitleStyle = {
    fontSize: '20px',
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: '8px',
    fontFamily: '"Orbitron", monospace',
  };

  const postMetaStyle = {
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: '12px',
    fontFamily: '"Orbitron", monospace',
  };

  const postExcerptStyle = {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.5',
    marginBottom: '16px',
  };

  const errorStyle = {
    color: '#ff4444',
    fontSize: '14px',
    fontFamily: '"Orbitron", monospace',
    marginBottom: '16px',
    textAlign: 'center',
  };

  const logoutButtonStyle = {
    ...secondaryButtonStyle,
    position: 'absolute',
    top: '90px',
    right: '24px',
    margin: 0,
  };

  // Login form
  if (!isAuthenticated) {
    return (
      <>
        <div style={pageStyle}>
          <Navbar />
          
          <div style={loginContainerStyle}>
            <div style={loginFormStyle}>
              <h1 style={loginTitleStyle}>Admin Access</h1>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.7)', 
                fontFamily: '"Orbitron", monospace',
                marginBottom: '32px',
                fontSize: '14px'
              }}>
                Enter password to access the blog admin panel
              </p>
              
              <form onSubmit={handleLogin}>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={passwordInputStyle}
                  required
                />
                
                {loginError && <div style={errorStyle}>{loginError}</div>}
                
                <button type="submit" style={buttonStyle}>
                  Access Admin Panel
                </button>
              </form>
            </div>
          </div>
          
          <Footer />
        </div>
      </>
    );
  }

  // Admin panel (authenticated)
  return (
    <>
      <div style={pageStyle}>
        <Navbar />
        
        <button 
          style={logoutButtonStyle}
          onClick={handleLogout}
        >
          Logout
        </button>
        
        <div style={containerStyle}>
          <div style={headerStyle}>
            <h1 style={titleStyle}>Blog Admin</h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontFamily: '"Orbitron", monospace' }}>
              Manage your blog posts
            </p>
          </div>

          <div style={{ marginBottom: '40px', textAlign: 'center' }}>
            <button 
              style={buttonStyle}
              onClick={() => {
                setShowForm(!showForm);
                setEditingPost(null);
                setFormData({
                  title: '',
                  excerpt: '',
                  content: '',
                  category: 'development',
                  tags: '',
                  readTime: '',
                  published: true
                });
              }}
            >
              {showForm ? 'Cancel' : 'New Post'}
            </button>
            <button style={secondaryButtonStyle} onClick={exportPosts}>
              Export Posts
            </button>
          </div>

          {showForm && (
            <form style={formStyle} onSubmit={handleSubmit}>
              <h3 style={{ 
                color: '#00ff88', 
                fontFamily: '"Orbitron", monospace',
                marginBottom: '24px' 
              }}>
                {editingPost ? 'Edit Post' : 'Create New Post'}
              </h3>
              
              <input
                type="text"
                name="title"
                placeholder="Post Title"
                value={formData.title}
                onChange={handleInputChange}
                style={inputStyle}
                required
              />

              <textarea
                name="excerpt"
                placeholder="Post Excerpt (brief description)"
                value={formData.excerpt}
                onChange={handleInputChange}
                style={textareaStyle}
                required
              />

              <textarea
                name="content"
                placeholder="Post Content (Markdown supported)"
                value={formData.content}
                onChange={handleInputChange}
                style={contentTextareaStyle}
                required
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                style={selectStyle}
              >
                <option value="development">Development</option>
                <option value="technology">Technology</option>
                <option value="personal">Personal</option>
                <option value="tutorial">Tutorial</option>
              </select>

              <input
                type="text"
                name="tags"
                placeholder="Tags (comma-separated): React, JavaScript, Tutorial"
                value={formData.tags}
                onChange={handleInputChange}
                style={inputStyle}
              />

              <input
                type="text"
                name="readTime"
                placeholder="Read Time: 5 min read"
                value={formData.readTime}
                onChange={handleInputChange}
                style={inputStyle}
              />

              <label style={{ 
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '24px',
                fontFamily: '"Orbitron", monospace',
                fontSize: '14px'
              }}>
                <input
                  type="checkbox"
                  name="published"
                  checked={formData.published}
                  onChange={handleInputChange}
                  style={{ marginRight: '8px' }}
                />
                Published
              </label>

              <button type="submit" style={buttonStyle}>
                {editingPost ? 'Update Post' : 'Create Post'}
              </button>
            </form>
          )}

          <div>
            <h3 style={{ 
              color: '#00ff88', 
              fontFamily: '"Orbitron", monospace',
              marginBottom: '24px' 
            }}>
              Your Posts ({posts.length})
            </h3>

            {posts.length === 0 ? (
              <div style={{ 
                textAlign: 'center', 
                padding: '60px 0',
                color: 'rgba(255, 255, 255, 0.5)',
                fontFamily: '"Orbitron", monospace'
              }}>
                No posts yet. Create your first post!
              </div>
            ) : (
              posts.map(post => (
                <div key={post.id} style={postCardStyle}>
                  <div style={postTitleStyle}>
                    {post.title}
                    {!post.published && (
                      <span style={{ 
                        color: '#ff4444', 
                        fontSize: '12px', 
                        marginLeft: '12px' 
                      }}>
                        (Draft)
                      </span>
                    )}
                  </div>
                  
                  <div style={postMetaStyle}>
                    {post.category} • {post.date} • {post.readTime}
                  </div>
                  
                  <div style={postExcerptStyle}>{post.excerpt}</div>
                  
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      style={{ ...buttonStyle, fontSize: '12px', padding: '6px 12px' }}
                      onClick={() => handleEdit(post)}
                    >
                      Edit
                    </button>
                    <button 
                      style={{ ...secondaryButtonStyle, fontSize: '12px', padding: '6px 12px' }}
                      onClick={() => togglePublished(post.id)}
                    >
                      {post.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button 
                      style={{ ...dangerButtonStyle, fontSize: '12px', padding: '6px 12px' }}
                      onClick={() => handleDelete(post.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default BlogAdmin;
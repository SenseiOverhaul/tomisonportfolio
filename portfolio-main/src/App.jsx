import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import BlogPage from './components/BlogPage';
import BlogPostPage from './components/BlogPostPage';
import BlogAdmin from './components/BlogAdmin';
import SubscribersAdmin from './components/SubscribersAdmin'; // Add this import
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/admin" element={<BlogAdmin />} />
          <Route path="/admin/subscribers" element={<SubscribersAdmin />} /> {/* Add this route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
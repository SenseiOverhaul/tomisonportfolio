import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './navbar';
import Footer from './footer';

// Hardcoded sample posts
const HARDCODED_POSTS = [
  {
    id: 1,
    title: "Why I Started This Blog",
    excerpt: "The story behind why I decided to start sharing my knowledge and experiences with the world.",
    content: `# Why I Started This Blog

I've always had thoughts, ideas, and lessons I wanted to share - but most of them get lost in group chats, random conversations, or just in my head.

Crazy thing is, I even used to vibe on Twitter with my legendary 31 followers 😂.

So, this blog is my way of putting it all in one place. A space where I can be myself, share what I'm learning, and maybe spark something valuable for you too.

Some posts will be about tech and projects I'm building. Others might be about life, friendships, or the random lessons I pick up along the way.

The goal isn't to sound perfect, abeg o...I am still a student of the game.

It's just to share honestly and hopefully leave you with something useful.

If you know me personally, you already know I like mixing curiosity with real talk. So expect both.

Thank you for reading this first post. I'm excited to see where this goes. LFG gang 🚀`,
    category: "personal",
    date: new Date().toISOString(),
    readTime: "2 min read",
    published: true,
    slug: "why-i-started-this-blog",
    tags: ["blogging", "motivation", "journey"],
    author: "Tomisin"
  },
  {
    id: 2,
    title: "HOW to Position Yourself to Win for 2026 (NO B.S Guide)",
    excerpt: "The brutal truth about what it really takes to dominate in 2026. No fluff, no feel-good nonsense—just the real strategies that separate winners from wannabes.",
    content: `# HOW to Position Yourself to Win for 2026 (NO B.S Guide)

Listen up.

While everyone else is making New Year resolutions they'll abandon by February, smart people are already positioning themselves for 2026.

This isn't another "believe in yourself" motivational post. This is about the brutal realities of what it takes to actually win.

## The Reality Check Nobody Talks About

Most people are not going to make it.

Not because they lack talent or opportunities, but because they refuse to face uncomfortable truths about themselves and the game they're playing.

**Truth #1: Your Competition Isn't Sleeping**

While you're scrolling social media, someone else is:
- Building skills that will be essential in 2026
- Networking with people who can change their trajectory  
- Taking calculated risks you're too scared to take
- Investing in their future self

**Truth #2: The Market Rewards Value, Not Effort**

Nobody cares how hard you're working if you're not creating value. Stop measuring your worth by hours logged and start measuring it by problems solved.

## The 2026 Winner's Playbook

### 1. Build Your Personal Monopoly

Find the intersection of:
- What you're naturally good at
- What the market desperately needs
- What you can get better at faster than anyone else

Then become the go-to person for that specific thing. Not good at everything—the BEST at one thing.

### 2. Master AI or Get Left Behind

AI isn't replacing humans, but humans who use AI are replacing humans who don't.

If you're not already leveraging AI in your work, you're already behind. Start now:
- Learn prompt engineering
- Automate repetitive tasks
- Use AI to enhance your creativity, not replace it
- Build AI-powered solutions for problems you understand

### 3. Network Like Your Future Depends on It (Because It Does)

Your network is your net worth, but most people network wrong:

**Don't do this:**
- Only reach out when you need something
- Focus on what you can get from people
- Network only within your industry

**Do this instead:**
- Lead with value and genuine interest
- Build relationships before you need them
- Connect with people in adjacent industries
- Become a connector yourself

### 4. Bet on Emerging Markets

While everyone is fighting over saturated markets, winners are already positioning in emerging ones:

- African tech ecosystem
- Climate tech solutions  
- Creator economy tools
- Web3 infrastructure (beyond just crypto)
- Mental health technology

### 5. Build Anti-Fragile Income Streams

One income source = one point of failure.

Build multiple streams that actually complement each other:
- Your main skill (consulting/freelance)
- Products that scale (courses, tools, SaaS)
- Investments (stocks, real estate, crypto)
- Networks that pay (affiliate, partnerships)

## The Uncomfortable Truths

**You probably need to quit something.** That hobby, that toxic relationship, that job that's keeping you comfortable but not growing.

**You probably need to start something.** That business idea, that skill you keep putting off, that conversation you're avoiding.

**You probably need to spend money.** On courses, on networking events, on tools, on your health. Investing in yourself isn't an expense—it's the highest ROI activity you can do.

## Your 2026 Action Plan

### Next 30 Days:
1. Audit your current skills vs. market demands
2. Identify your personal monopoly opportunity  
3. Start one high-value relationship per week
4. Begin your AI integration journey

### Next 90 Days:
1. Launch your first income stream experiment
2. Join or create a mastermind group
3. Attend industry events (virtual or in-person)
4. Start sharing your expertise publicly

### Next 12 Months:
1. Build your reputation as THE person for your thing
2. Generate income from at least 2 different streams
3. Have a network that actively supports your goals
4. Position yourself in an emerging market

## The Bottom Line

2026 winners are being made right now, in 2025.

Not by luck, not by connections, not by circumstances.

By deliberate actions, uncomfortable choices, and relentless focus on value creation.

The question isn't whether opportunities will exist in 2026.

The question is: **Will you be positioned to capture them?**

---

*Ready to dominate 2026? The blueprint is here. The execution is up to you.*`,
    category: "business",
    date: new Date().toISOString(),
    readTime: "8 min read",
    published: true,
    slug: "how-to-position-yourself-to-win-for-2026",
    tags: ["strategy", "business", "2026", "positioning", "success"],
    author: "Tomisin"
  }
];

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredPost, setHoveredPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load posts - always use hardcoded posts first, then check localStorage for additional posts
  useEffect(() => {
    const loadPosts = () => {
      let finalPosts = [...HARDCODED_POSTS]; // Start with hardcoded posts
      
      // Try to load additional posts from localStorage
      try {
        const savedPosts = localStorage.getItem('blogPosts');
        if (savedPosts) {
          const parsedPosts = JSON.parse(savedPosts);
          if (Array.isArray(parsedPosts)) {
            // Only add posts from localStorage that don't already exist (by slug)
            const localStoragePosts = parsedPosts.filter(post => 
              post.published && !finalPosts.some(hp => hp.slug === post.slug)
            );
            finalPosts = [...finalPosts, ...localStoragePosts];
          }
        }
      } catch (error) {
        console.error('Error loading posts from localStorage:', error);
        // Continue with just hardcoded posts if there's an error
      }
      
      setPosts(finalPosts);
      setLoading(false);
    };

    loadPosts();
  }, []);

  // Get available categories from actual posts
  const getAvailableCategories = () => {
    const uniqueCategories = [...new Set(posts.map(post => post.category))];
    return [
      { key: 'all', label: 'All Posts' },
      ...uniqueCategories.map(cat => ({ 
        key: cat, 
        label: cat.charAt(0).toUpperCase() + cat.slice(1) 
      }))
    ];
  };

  const categories = getAvailableCategories();

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (post.tags && post.tags.some(tag => 
                           tag.toLowerCase().includes(searchTerm.toLowerCase())
                         ));
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#000000',
  };

  const blogSectionStyle = {
    paddingTop: '120px',
    paddingBottom: '80px',
    position: 'relative',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '80px',
  };

  const titleStyle = {
    fontSize: '56px',
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '3px',
    marginBottom: '24px',
    textShadow: '0 0 30px rgba(0, 255, 136, 0.6)',
    animation: 'glow 2s ease-in-out infinite alternate',
  };

  const subtitleStyle = {
    fontSize: '20px',
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '1px',
    maxWidth: '700px',
    margin: '0 auto',
    lineHeight: '1.6',
  };

  const statsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '48px',
    marginTop: '40px',
    marginBottom: '60px',
  };

  const statItemStyle = {
    textAlign: 'center',
  };

  const statNumberStyle = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#00ff88',
    fontFamily: '"Orbitron", monospace',
    display: 'block',
  };

  const statLabelStyle = {
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  };

  const controlsStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    marginBottom: '80px',
    alignItems: 'center',
  };

  const searchBarStyle = {
    width: '100%',
    maxWidth: '500px',
    padding: '16px 24px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(0, 255, 136, 0.3)',
    borderRadius: '30px',
    color: '#ffffff',
    fontSize: '16px',
    fontFamily: '"Orbitron", monospace',
    outline: 'none',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
    textAlign: 'center',
  };

  const categoriesStyle = {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  };

  const categoryButtonStyle = (isActive) => ({
    padding: '12px 28px',
    backgroundColor: isActive ? '#00ff88' : 'transparent',
    color: isActive ? '#000000' : '#00ff88',
    border: '2px solid #00ff88',
    borderRadius: '25px',
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '0.5px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textTransform: 'uppercase',
    position: 'relative',
    overflow: 'hidden',
  });

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
    gap: '40px',
    marginBottom: '80px',
  };

  const postCardStyle = (isHovered) => ({
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    padding: '40px',
    cursor: 'pointer',
    transition: 'all 0.4s ease',
    position: 'relative',
    overflow: 'hidden',
    backdropFilter: 'blur(10px)',
    ...(isHovered && {
      transform: 'translateY(-12px)',
      border: '1px solid rgba(0, 255, 136, 0.5)',
      boxShadow: '0 25px 50px rgba(0, 255, 136, 0.15), inset 0 0 30px rgba(0, 255, 136, 0.05)',
    }),
  });

  const postMetaStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '20px',
    fontSize: '12px',
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: '"Orbitron", monospace',
    flexWrap: 'wrap',
  };

  const categoryTagStyle = {
    padding: '6px 16px',
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    color: '#00ff88',
    borderRadius: '15px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  };

  const postTitleStyle = {
    fontSize: '28px',
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '1px',
    marginBottom: '20px',
    lineHeight: '1.3',
    transition: 'color 0.3s ease',
  };

  const postExcerptStyle = {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: '1.6',
    marginBottom: '24px',
  };

  const tagsStyle = {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '20px',
  };

  const tagStyle = {
    padding: '4px 12px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: 'rgba(255, 255, 255, 0.6)',
    borderRadius: '12px',
    fontSize: '11px',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '0.5px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  };

  const readMoreStyle = {
    color: '#00ff88',
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
  };

  const emptyStateStyle = {
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: '20px',
    fontFamily: '"Orbitron", monospace',
    padding: '80px 0',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  };

  const adminLinkStyle = {
    display: 'inline-block',
    marginTop: '20px',
    padding: '12px 24px',
    backgroundColor: '#00ff88',
    color: '#000000',
    textDecoration: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: '"Orbitron", monospace',
    transition: 'all 0.3s ease',
  };

  const loadingStyle = {
    textAlign: 'center',
    color: '#00ff88',
    fontSize: '20px',
    fontFamily: '"Orbitron", monospace',
    padding: '80px 0',
  };

  const keyframes = `
    @keyframes glow {
      0% { 
        text-shadow: 0 0 30px rgba(0, 255, 136, 0.6);
        transform: scale(1);
      }
      100% { 
        text-shadow: 0 0 40px rgba(0, 255, 136, 0.8);
        transform: scale(1.02);
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .blog-post-card {
      animation: fadeInUp 0.8s ease forwards;
    }

    .blog-header {
      animation: slideInLeft 1s ease forwards;
    }

    .search-bar:focus {
      border-color: #00ff88;
      box-shadow: 0 0 25px rgba(0, 255, 136, 0.3);
      transform: scale(1.02);
    }

    .category-btn:hover:not(.active) {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(0, 255, 136, 0.3);
      background-color: rgba(0, 255, 136, 0.1);
    }

    .read-more::after {
      content: '→';
      transition: transform 0.3s ease;
    }

    .read-more:hover::after {
      transform: translateX(4px);
    }

    .post-card-hover::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.1), transparent);
      transition: left 0.5s ease;
    }

    .post-card-hover:hover::before {
      left: 100%;
    }

    .admin-link:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(0, 255, 136, 0.4);
    }

    @media (max-width: 768px) {
      .blog-grid {
        grid-template-columns: 1fr;
        gap: 32px;
      }
      
      .blog-title {
        font-size: 42px;
      }
      
      .blog-stats {
        flex-direction: column;
        gap: 24px;
      }
      
      .categories {
        flex-direction: column;
        align-items: center;
      }
      
      .post-card {
        padding: 32px 24px;
      }
    }

    @media (max-width: 480px) {
      .blog-title {
        font-size: 36px;
      }
      
      .search-bar {
        padding: 12px 20px;
        font-size: 14px;
      }
    }
  `;

  if (loading) {
    return (
      <>
        <style>{keyframes}</style>
        <div style={pageStyle}>
          <Navbar />
          <div style={loadingStyle}>Loading blog posts...</div>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <style>{keyframes}</style>
      <div style={pageStyle}>
        <Navbar />
        
        <section style={blogSectionStyle}>
          <div style={containerStyle}>
            {/* Header */}
            <div style={headerStyle} className="blog-header">
              <h1 style={titleStyle} className="blog-title">My Blog</h1>
              <p style={subtitleStyle}>
                Insights, tutorials, and thoughts on web development, technology, and my journey as a developer. 
                Sharing knowledge and experiences to help fellow developers grow.
              </p>
              
              {/* Stats */}
              <div style={statsStyle} className="blog-stats">
                <div style={statItemStyle}>
                  <span style={statNumberStyle}>{posts.length}</span>
                  <span style={statLabelStyle}>Articles</span>
                </div>
                <div style={statItemStyle}>
                  <span style={statNumberStyle}>{categories.length - 1}</span>
                  <span style={statLabelStyle}>Categories</span>
                </div>
                <div style={statItemStyle}>
                  <span style={statNumberStyle}>
                    {posts.reduce((total, post) => {
                      const readTime = parseInt(post.readTime);
                      return total + (isNaN(readTime) ? 5 : readTime);
                    }, 0)}
                  </span>
                  <span style={statLabelStyle}>Min Read</span>
                </div>
              </div>
            </div>

            {posts.length > 0 ? (
              <>
                {/* Search and Filter Controls */}
                <div style={controlsStyle} className="blog-controls">
                  <input
                    type="text"
                    placeholder="Search articles by title, content, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={searchBarStyle}
                    className="search-bar"
                  />
                  
                  <div style={categoriesStyle} className="categories">
                    {categories.map(category => (
                      <button
                        key={category.key}
                        onClick={() => setSelectedCategory(category.key)}
                        style={categoryButtonStyle(selectedCategory === category.key)}
                        className={`category-btn ${selectedCategory === category.key ? 'active' : ''}`}
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Blog Posts Grid */}
                {filteredPosts.length > 0 ? (
                  <div style={gridStyle} className="blog-grid">
                    {filteredPosts.map((post, index) => (
                      <article
                        key={post.id}
                        className="blog-post-card post-card-hover"
                        style={{
                          ...postCardStyle(hoveredPost === post.id),
                          animationDelay: `${index * 0.1}s`
                        }}
                        onMouseEnter={() => setHoveredPost(post.id)}
                        onMouseLeave={() => setHoveredPost(null)}
                        onClick={() => navigate(`/blog/${post.slug}`)}
                      >
                        <div style={postMetaStyle}>
                          <span style={categoryTagStyle}>{post.category}</span>
                          <span>{formatDate(post.date)}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>
                        
                        <h2 style={postTitleStyle}>{post.title}</h2>
                        
                        <p style={postExcerptStyle}>{post.excerpt}</p>
                        
                        {post.tags && post.tags.length > 0 && (
                          <div style={tagsStyle}>
                            {post.tags.map(tag => (
                              <span key={tag} style={tagStyle}>#{tag}</span>
                            ))}
                          </div>
                        )}
                        
                        <span style={readMoreStyle} className="read-more">
                          Read Full Article
                        </span>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div style={emptyStateStyle}>
                    <h3>No articles found</h3>
                    <p>Try adjusting your search terms or category filter.</p>
                  </div>
                )}
              </>
            ) : (
              <div style={emptyStateStyle}>
                <h3>Welcome to My Blog!</h3>
                <p>No published posts yet. Check back soon for exciting content!</p>
                <a 
                  href="/admin" 
                  style={adminLinkStyle}
                  className="admin-link"
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(0, 255, 136, 0.4)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Create Your First Post
                </a>
              </div>
            )}
          </div>
        </section>
        
        <Footer />
      </div>
    </>
  );
};

export default BlogPage;
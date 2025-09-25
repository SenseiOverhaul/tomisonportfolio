import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './navbar';
import Footer from './footer';

// Email Modal Component
const EmailModal = ({ isOpen, onClose, blogTitle }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    try {
      // Store email in localStorage
      const existingEmails = JSON.parse(localStorage.getItem('blogSubscribers') || '[]');
      
      // Check if email already exists
      if (existingEmails.some(subscriber => subscriber.email === email)) {
        setError('This email is already subscribed!');
        setIsSubmitting(false);
        return;
      }

      const newSubscriber = {
        email,
        subscribedAt: new Date().toISOString(),
        source: blogTitle,
        id: Date.now()
      };

      existingEmails.push(newSubscriber);
      localStorage.setItem('blogSubscribers', JSON.stringify(existingEmails));

      setIsSuccess(true);
      setTimeout(() => {
        onClose();
        setIsSuccess(false);
        setEmail('');
      }, 2000);
    } catch (error) {
      setError('Something went wrong. Please try again.');
    }
    setIsSubmitting(false);
  };

  if (!isOpen) return null;

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  };

  const modalContentStyle = {
    backgroundColor: '#111111',
    border: '2px solid #00ff88',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '500px',
    width: '100%',
    position: 'relative',
    boxShadow: '0 0 50px rgba(0, 255, 136, 0.3)',
    animation: 'modalSlideIn 0.3s ease-out',
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'transparent',
    border: 'none',
    color: '#ffffff',
    fontSize: '24px',
    cursor: 'pointer',
    padding: '5px',
    borderRadius: '50%',
    width: '35px',
    height: '35px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  };

  const modalTitleStyle = {
    fontSize: '28px',
    fontWeight: '700',
    color: '#00ff88',
    fontFamily: '"Orbitron", monospace',
    textAlign: 'center',
    marginBottom: '20px',
    letterSpacing: '1px',
  };

  const modalTextStyle = {
    fontSize: '16px',
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: '1.6',
    textAlign: 'center',
    marginBottom: '30px',
    fontFamily: '"Orbitron", monospace',
  };

  const inputStyle = {
    width: '100%',
    padding: '16px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '2px solid rgba(0, 255, 136, 0.3)',
    borderRadius: '10px',
    color: '#ffffff',
    fontSize: '16px',
    fontFamily: '"Orbitron", monospace',
    outline: 'none',
    marginBottom: '20px',
    transition: 'all 0.3s ease',
  };

  const buttonStyle = {
    width: '100%',
    padding: '16px',
    backgroundColor: isSuccess ? '#00ff88' : '#00ff88',
    color: '#000000',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    fontFamily: '"Orbitron", monospace',
    cursor: isSubmitting ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s ease',
    opacity: isSubmitting ? 0.7 : 1,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  };

  const errorStyle = {
    color: '#ff4444',
    fontSize: '14px',
    textAlign: 'center',
    marginTop: '10px',
    fontFamily: '"Orbitron", monospace',
  };

  const successStyle = {
    color: '#00ff88',
    fontSize: '16px',
    textAlign: 'center',
    fontFamily: '"Orbitron", monospace',
    fontWeight: '600',
  };

  return (
    <>
      <style>
        {`
          @keyframes modalSlideIn {
            from {
              opacity: 0;
              transform: translateY(-50px) scale(0.9);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
      <div style={modalOverlayStyle} onClick={onClose}>
        <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
          <button 
            style={closeButtonStyle}
            onClick={onClose}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            ×
          </button>

          {isSuccess ? (
            <div style={successStyle}>
              <h3>🎉 You're In!</h3>
              <p>Thanks for subscribing! You'll be the first to know when this drops.</p>
            </div>
          ) : (
            <>
              <h3 style={modalTitleStyle}>🚀 Get Ahead of the Game</h3>
              <p style={modalTextStyle}>
                This isn't just another "how to succeed" post. It's a no-BS blueprint that separates the winners from the wishful thinkers in 2026.
                <br /><br />
                <strong style={{color: '#00ff88'}}>Be the first to get exclusive access</strong> before it goes live to everyone else.
              </p>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00ff88';
                    e.target.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 255, 136, 0.3)';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
                
                <button 
                  type="submit" 
                  style={buttonStyle}
                  disabled={isSubmitting}
                  onMouseOver={(e) => {
                    if (!isSubmitting) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(0, 255, 136, 0.4)';
                    }
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {isSubmitting ? 'Getting You Access...' : 'Get Exclusive Access'}
                </button>

                {error && <p style={errorStyle}>{error}</p>}
              </form>

              <p style={{...modalTextStyle, fontSize: '12px', marginTop: '20px', marginBottom: '0'}}>
                No spam, just value. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
};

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
    date: "2025-09-21",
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

### 1. Master AI or Get Left Behind

AI isn't replacing humans, but humans who use AI are replacing humans who don't.

If you're not already leveraging AI in your work, you're already behind. Start now:
- Learn prompt engineering
- Automate repetitive tasks
- Use AI to enhance your creativity, not replace it
- Build AI-powered solutions for problems you understand

### 2. Build Your Personal Monopoly

Find the intersection of:
- What you're naturally good at
- What the market desperately needs
- What you can get better at faster than anyone else

Then become the go-to person for that specific thing. Not good at everything—the BEST at one thing.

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

*Ready to dominate 2026? The blueprint is here. The execution is up to you.*

<div style="margin: 40px 0; padding: 30px; background: linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(0, 255, 136, 0.05)); border: 2px solid rgba(0, 255, 136, 0.3); border-radius: 15px; text-align: center;">

**🚀 Want the Full 2026 Positioning Strategy?**

This post just scratches the surface. I'm putting together the complete no-BS blueprint that covers:

- The exact industries to watch (and which to avoid)
- My personal network-building templates that landed me $100K+ opportunities
- The 5 emerging skills that will be worth $200K+ by 2026  
- Case studies of people who positioned perfectly for previous market shifts
- The psychological frameworks winners use to stay ahead

**Be the first to get it when it drops.**

<button onclick="window.showEmailModal && window.showEmailModal()" style="background: #00ff88; color: #000000; border: none; padding: 16px 32px; border-radius: 8px; font-size: 18px; font-weight: 600; font-family: 'Orbitron', monospace; cursor: pointer; transition: all 0.3s ease; text-transform: uppercase; letter-spacing: 1px; margin-top: 20px;">
Get Exclusive Access →
</button>

</div>`,
    category: "business",
    date: "2025-09-22",
    readTime: "8 min read",
    published: true,
    slug: "how-to-position-yourself-to-win-for-2026",
    tags: ["strategy", "business", "2026", "positioning", "success"],
    author: "Tomisin"
  }
];

const BlogPostPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEmailModal, setShowEmailModal] = useState(false);

  useEffect(() => {
    console.log('BlogPostPage mounted with slug:', slug);
    
    const loadPosts = () => {
      // Always start with hardcoded posts
      let posts = [...HARDCODED_POSTS];
      
      console.log('Loading posts for slug:', slug);
      console.log('Hardcoded posts available:', HARDCODED_POSTS);

      try {
        // Try to load additional posts from localStorage
        const savedPosts = localStorage.getItem('blogPosts');
        if (savedPosts) {
          try {
            const parsedPosts = JSON.parse(savedPosts);
            if (Array.isArray(parsedPosts)) {
              const localStoragePosts = parsedPosts.filter(localPost => 
                localPost.published && !posts.some(hp => hp.slug === localPost.slug)
              );
              posts = [...posts, ...localStoragePosts];
              console.log('Added localStorage posts:', localStoragePosts.length);
            }
          } catch (localStorageError) {
            console.error('Error parsing localStorage posts:', localStorageError);
          }
        }
      } catch (error) {
        console.error('Error loading posts:', error);
      }

      // Find the current post by slug
      const currentPost = posts.find(p => p.slug === slug);
      
      console.log('Total posts available:', posts.length);
      console.log('Posts slugs:', posts.map(p => p.slug));
      console.log('Found post for slug', slug, ':', currentPost);

      if (currentPost) {
        setPost(currentPost);
        
        // Get related posts
        const related = posts
          .filter(p => p.category === currentPost.category && p.id !== currentPost.id)
          .slice(0, 3);
        setRelatedPosts(related);
        setError(null);
      } else {
        console.error('Post not found for slug:', slug);
        setError(`Post "${slug}" not found`);
        setPost(null);
      }
      
      setLoading(false);
    };

    // Small delay to ensure component is properly mounted
    const timer = setTimeout(loadPosts, 100);
    return () => clearTimeout(timer);
  }, [slug]);

  // Make showEmailModal function globally available for the button in blog content
  useEffect(() => {
    window.showEmailModal = () => setShowEmailModal(true);
    return () => {
      delete window.showEmailModal;
    };
  }, []);

  // Simple markdown-like text processing
  const processContent = (content) => {
    if (!content) return '';
    
    return content
      .replace(/^### (.*$)/gim, '<h3 class="blog-h3">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="blog-h2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="blog-h1">$1</h1>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      .replace(/```(\w+)?\n([\s\S]*?)```/gim, '<pre class="code-block"><code>$2</code></pre>')
      .replace(/`([^`]+)`/gim, '<code class="inline-code">$1</code>')
      .replace(/\n/gim, '<br>');
  };

  const formatDate = (dateString) => {
    try {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    } catch (error) {
      return 'Unknown date';
    }
  };

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: '#000000', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div style={{ 
          color: '#00ff88', 
          fontSize: '20px', 
          fontFamily: '"Orbitron", monospace' 
        }}>
          Loading blog post...
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#000000' }}>
        <Navbar />
        <div style={{ 
          paddingTop: '120px', 
          paddingBottom: '80px',
          textAlign: 'center', 
          color: '#ffffff',
          fontFamily: '"Orbitron", monospace',
          maxWidth: '600px',
          margin: '0 auto',
          padding: '120px 24px 80px'
        }}>
          <h1 style={{
            fontSize: '48px',
            color: '#00ff88',
            marginBottom: '24px'
          }}>Post Not Found</h1>
          <p style={{
            fontSize: '18px',
            marginBottom: '40px',
            color: 'rgba(255, 255, 255, 0.7)'
          }}>
            {error || 'The blog post you\'re looking for doesn\'t exist.'}
          </p>
          
          <div style={{ marginBottom: '32px' }}>
            <button 
              onClick={() => navigate('/blog')}
              style={{
                backgroundColor: '#00ff88',
                color: '#000000',
                border: 'none',
                padding: '16px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: '"Orbitron", monospace',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginRight: '16px'
              }}
            >
              View Blog
            </button>
            <button 
              onClick={() => navigate('/')}
              style={{
                backgroundColor: 'transparent',
                color: '#00ff88',
                border: '2px solid #00ff88',
                padding: '14px 30px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                fontFamily: '"Orbitron", monospace',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Back Home
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Rest of your component styles...
  const pageStyle = {
    minHeight: '100vh',
    backgroundColor: '#000000',
    color: '#ffffff',
  };

  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '120px 24px 80px',
  };

  const backButtonStyle = {
    backgroundColor: 'transparent',
    color: '#00ff88',
    border: '2px solid #00ff88',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    fontFamily: '"Orbitron", monospace',
    cursor: 'pointer',
    marginBottom: '40px',
    transition: 'all 0.3s ease',
  };

  const titleStyle = {
    fontSize: '48px',
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '1px',
    lineHeight: '1.2',
    marginBottom: '24px',
  };

  const metaStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    fontSize: '14px',
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: '"Orbitron", monospace',
    marginBottom: '40px',
    flexWrap: 'wrap',
  };

  const categoryTagStyle = {
    padding: '4px 12px',
    backgroundColor: 'rgba(0, 255, 136, 0.2)',
    color: '#00ff88',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  };

  const contentStyle = {
    fontSize: '18px',
    lineHeight: '1.8',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '60px',
    fontFamily: 'Georgia, serif',
  };

  const tagsStyle = {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '60px',
  };

  const tagStyle = {
    padding: '6px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: 'rgba(255, 255, 255, 0.7)',
    borderRadius: '20px',
    fontSize: '12px',
    fontFamily: '"Orbitron", monospace',
    letterSpacing: '0.5px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  };

  const blogContentStyles = `
    .blog-h1 { font-size: 36px; font-weight: 700; color: #00ff88; font-family: "Orbitron", monospace; margin: 40px 0 24px 0; line-height: 1.2; }
    .blog-h2 { font-size: 28px; font-weight: 600; color: #ffffff; font-family: "Orbitron", monospace; margin: 32px 0 20px 0; line-height: 1.3; }
    .blog-h3 { font-size: 22px; font-weight: 600; color: rgba(255, 255, 255, 0.9); font-family: "Orbitron", monospace; margin: 24px 0 16px 0; line-height: 1.4; }
    .code-block { background: rgba(0, 255, 136, 0.1); border: 1px solid rgba(0, 255, 136, 0.3); border-radius: 12px; padding: 20px; margin: 24px 0; overflow-x: auto; font-family: 'Fira Code', 'Monaco', 'Consolas', monospace; font-size: 14px; line-height: 1.5; }
    .code-block code { color: #00ff88; background: none; padding: 0; border: none; border-radius: 0; }
    .inline-code { background: rgba(0, 255, 136, 0.2); color: #00ff88; padding: 2px 6px; border-radius: 4px; font-family: 'Fira Code', 'Monaco', 'Consolas', monospace; font-size: 14px; }
  `;

  return (
    <>
      <style>{blogContentStyles}</style>
      <div style={pageStyle}>
        <Navbar />
        <div style={containerStyle}>
          <button 
            style={backButtonStyle}
            onClick={() => navigate('/blog')}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#00ff88';
              e.target.style.color = '#000000';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#00ff88';
            }}
          >
            ← Back to Blog
          </button>

          <article>
            <header>
              <h1 style={titleStyle}>{post.title}</h1>
              <div style={metaStyle}>
                <span style={categoryTagStyle}>{post.category}</span>
                <span>{formatDate(post.date)}</span>
                <span>•</span>
                <span>{post.readTime}</span>
                <span>•</span>
                <span>By {post.author}</span>
              </div>
            </header>

            <div 
              style={contentStyle}
              dangerouslySetInnerHTML={{ __html: processContent(post.content) }}
            />

            {post.tags && post.tags.length > 0 && (
              <div style={tagsStyle}>
                {post.tags.map(tag => (
                  <span key={tag} style={tagStyle}>#{tag}</span>
                ))}
              </div>
            )}
          </article>

          {relatedPosts.length > 0 && (
            <section style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '40px' }}>
              <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#00ff88', fontFamily: '"Orbitron", monospace', marginBottom: '24px' }}>Related Articles</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                {relatedPosts.map(relatedPost => (
                  <div
                    key={relatedPost.id}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      padding: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                    onClick={() => navigate(`/blog/${relatedPost.slug}`)}
                  >
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', fontFamily: '"Orbitron", monospace', marginBottom: '8px', lineHeight: '1.3' }}>{relatedPost.title}</h4>
                    <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)', fontFamily: '"Orbitron", monospace' }}>
                      {relatedPost.category} • {relatedPost.readTime}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
        <Footer />
        
        {/* Email Modal */}
        <EmailModal 
          isOpen={showEmailModal} 
          onClose={() => setShowEmailModal(false)}
          blogTitle={post?.title}
        />
      </div>
    </>
  );
};

export default BlogPostPage;
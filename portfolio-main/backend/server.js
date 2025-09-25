import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Path to subscribers JSON file
const SUBSCRIBERS_FILE = path.join(__dirname, 'subscribers.json');

// Ensure subscribers file exists
const ensureSubscribersFile = () => {
  if (!fs.existsSync(SUBSCRIBERS_FILE)) {
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify([], null, 2));
    console.log('📁 Created subscribers.json file');
  }
};

// Read subscribers from file
const readSubscribers = () => {
  try {
    const data = fs.readFileSync(SUBSCRIBERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading subscribers file:', error);
    return [];
  }
};

// Write subscribers to file
const writeSubscribers = (subscribers) => {
  try {
    fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing subscribers file:', error);
    return false;
  }
};

// Initialize
ensureSubscribersFile();

// ========== API ROUTES ==========

// Health check (root)
app.get('/', (req, res) => {
  res.json({
    message: 'Blog Backend Server is running!',
    endpoints: {
      subscribe: 'POST /api/subscribe',
      subscribers: 'GET /api/subscribers',
      health: 'GET /api/health'
    }
  });
});

// Health endpoint
app.get('/api/health', (req, res) => {
  const subscribers = readSubscribers();
  res.json({
    status: 'healthy',
    totalSubscribers: subscribers.length,
    timestamp: new Date().toISOString()
  });
});

// Get all subscribers
app.get('/api/subscribers', (req, res) => {
  try {
    const subscribers = readSubscribers();
    res.json(subscribers);
  } catch (error) {
    console.error('Error fetching subscribers:', error);
    res.status(500).json({ error: 'Failed to fetch subscribers' });
  }
});

// Subscribe endpoint
app.post('/api/subscribe', (req, res) => {
  try {
    const { email, source = 'Unknown' } = req.body;

    // Validation
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Valid email address is required' });
    }

    const subscribers = readSubscribers();

    // Check for duplicate
    if (subscribers.some(sub => sub.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ error: 'Email already subscribed' });
    }

    // Create new subscriber
    const newSubscriber = {
      id: Date.now().toString(),
      email: email.toLowerCase(),
      source,
      subscribedAt: new Date().toISOString(),
      ip: req.ip || req.connection.remoteAddress
    };

    // Add to subscribers array
    subscribers.push(newSubscriber);

    // Save to file
    if (writeSubscribers(subscribers)) {
      console.log('✅ New subscriber:', newSubscriber.email);
      res.json({
        success: true,
        message: 'Successfully subscribed!',
        subscriber: newSubscriber
      });
    } else {
      throw new Error('Failed to save subscriber');
    }
  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete subscriber (admin function)
app.delete('/api/subscribers/:id', (req, res) => {
  try {
    const { id } = req.params;
    const subscribers = readSubscribers();
    const initialLength = subscribers.length;

    const filteredSubscribers = subscribers.filter(sub => sub.id !== id);

    if (filteredSubscribers.length === initialLength) {
      return res.status(404).json({ error: 'Subscriber not found' });
    }

    if (writeSubscribers(filteredSubscribers)) {
      res.json({ success: true, message: 'Subscriber deleted' });
    } else {
      throw new Error('Failed to save changes');
    }
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ========== FRONTEND SERVE (React build) ==========
// Serve static files from React's dist folder
app.use(express.static(path.join(__dirname, '../dist')));

// Fallback to index.html for React Router (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist', 'index.html'));
});

// ========== START SERVER ==========
app.listen(PORT, () => {
  console.log('🚀 Blog Backend Server running on port', PORT);
  console.log('📁 Subscribers file:', SUBSCRIBERS_FILE);
  console.log('🌐 Health check: http://localhost:' + PORT + '/api/health');
  console.log('📧 Subscribe endpoint: POST http://localhost:' + PORT + '/api/subscribe');
  console.log('👥 Subscribers endpoint: GET http://localhost:' + PORT + '/api/subscribers');
});

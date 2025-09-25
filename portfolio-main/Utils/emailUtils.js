// Utils/emailUtils.js

// Get the API base URL depending on environment
const getAPIUrl = () => {
  if (process.env.NODE_ENV === 'production') {
    // 🔹 Replace with your real production URL later
    return 'https://your-production-url.com/api';
  }
  // 🔹 Dev backend runs on port 5000 by default
  return 'http://localhost:5000/api';
};

const API_URL = getAPIUrl();

// ✅ Add a subscriber
export const addSubscriber = async (email, source = 'Unknown') => {
  const response = await fetch(`${API_URL}/subscribers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, source })
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || 'Failed to add subscriber');
  }
  return response.json();
};

// ✅ Get all subscribers
export const getSubscribers = async () => {
  const response = await fetch(`${API_URL}/subscribers`);
  if (!response.ok) throw new Error('Failed to fetch subscribers');
  return response.json();
};

// ✅ Clear all subscribers
export const clearSubscribers = async () => {
  await fetch(`${API_URL}/subscribers`, { method: 'DELETE' });
};

// ✅ Download subscribers as CSV
export const downloadCSV = async () => {
  const subscribers = await getSubscribers();
  if (!subscribers.length) {
    alert('No subscribers to export!');
    return;
  }

  const headers = ['Email', 'Date Subscribed', 'Source'];
  const csvRows = subscribers.map(sub => [
    sub.email,
    sub.subscribedAt,
    sub.source || 'Unknown'
  ]);

  const csvContent = [
    headers.join(','),
    ...csvRows.map(row => row.map(field => `"${field}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `subscribers-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
};

// ✅ Save subscribers to JSON file
export const saveSubscribersToFile = async () => {
  const subscribers = await getSubscribers();
  if (!subscribers.length) {
    alert('No subscribers to save!');
    return;
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const data = {
    exportedAt: new Date().toISOString(),
    totalSubscribers: subscribers.length,
    subscribers
  };

  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `subscribers-backup-${timestamp}.json`;
  a.click();
  window.URL.revokeObjectURL(url);

  alert(`✅ Exported ${subscribers.length} subscribers to file!`);
};

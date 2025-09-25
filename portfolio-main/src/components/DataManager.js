// DataManager.js - Handles blog post data with better persistence
class DataManager {
  constructor() {
    this.STORAGE_KEY = 'tomisin_blog_posts';
    this.BACKUP_KEY = 'tomisin_blog_backup';
    this.VERSION_KEY = 'tomisin_blog_version';
    this.CURRENT_VERSION = '1.0';
  }

  // Save posts with backup
  savePosts(posts) {
    try {
      const data = {
        posts,
        timestamp: Date.now(),
        version: this.CURRENT_VERSION
      };
      
      // Save main data
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
      
      // Save backup (in case main gets corrupted)
      localStorage.setItem(this.BACKUP_KEY, JSON.stringify(data));
      
      console.log(`Saved ${posts.length} blog posts`);
      return true;
    } catch (error) {
      console.error('Error saving posts:', error);
      return false;
    }
  }

  // Load posts with fallback to backup
  loadPosts() {
    try {
      // Try main storage first
      let data = this.loadFromStorage(this.STORAGE_KEY);
      
      // If main storage fails, try backup
      if (!data) {
        console.log('Main storage failed, trying backup...');
        data = this.loadFromStorage(this.BACKUP_KEY);
      }
      
      // If both fail, return empty array
      if (!data) {
        console.log('No saved posts found');
        return [];
      }
      
      console.log(`Loaded ${data.posts.length} blog posts`);
      return data.posts;
    } catch (error) {
      console.error('Error loading posts:', error);
      return [];
    }
  }

  // Load from specific storage key
  loadFromStorage(key) {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return null;
      
      const data = JSON.parse(stored);
      
      // Validate data structure
      if (!data.posts || !Array.isArray(data.posts)) {
        console.error('Invalid data structure in storage');
        return null;
      }
      
      return data;
    } catch (error) {
      console.error(`Error loading from ${key}:`, error);
      return null;
    }
  }

  // Export posts to downloadable JSON
  exportPosts(posts) {
    try {
      const exportData = {
        posts,
        exportDate: new Date().toISOString(),
        version: this.CURRENT_VERSION,
        source: 'Tomisin Blog Admin'
      };
      
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = `tomisin-blog-posts-${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      
      console.log('Posts exported successfully');
      return true;
    } catch (error) {
      console.error('Error exporting posts:', error);
      return false;
    }
  }

  // Import posts from JSON file
  importPosts(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          
          // Validate imported data
          if (!data.posts || !Array.isArray(data.posts)) {
            throw new Error('Invalid file format');
          }
          
          // Validate each post has required fields
          const validPosts = data.posts.filter(post => 
            post.title && post.content && post.excerpt
          );
          
          console.log(`Imported ${validPosts.length} valid posts`);
          resolve(validPosts);
        } catch (error) {
          console.error('Error importing posts:', error);
          reject(error);
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Error reading file'));
      };
      
      reader.readAsText(file);
    });
  }

  // Clear all data (use with caution)
  clearAllData() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.BACKUP_KEY);
      localStorage.removeItem(this.VERSION_KEY);
      console.log('All blog data cleared');
      return true;
    } catch (error) {
      console.error('Error clearing data:', error);
      return false;
    }
  }

  // Get storage info
  getStorageInfo() {
    try {
      const main = localStorage.getItem(this.STORAGE_KEY);
      const backup = localStorage.getItem(this.BACKUP_KEY);
      
      return {
        hasMain: !!main,
        hasBackup: !!backup,
        mainSize: main ? main.length : 0,
        backupSize: backup ? backup.length : 0,
        lastUpdate: main ? JSON.parse(main).timestamp : null
      };
    } catch (error) {
      console.error('Error getting storage info:', error);
      return {
        hasMain: false,
        hasBackup: false,
        mainSize: 0,
        backupSize: 0,
        lastUpdate: null
      };
    }
  }
}

// Create singleton instance
const dataManager = new DataManager();

export default dataManager;
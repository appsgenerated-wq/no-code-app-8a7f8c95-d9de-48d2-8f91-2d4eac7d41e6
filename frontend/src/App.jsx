import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import './index.css';
import { testBackendConnection, createManifestWithLogging } from './services/apiService.js';

const manifest = new Manifest();

function App() {
  const [user, setUser] = useState(null);
  const [backendConnected, setBackendConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('Testing...');
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const currentUser = await manifest.from('User').me();
        setUser(currentUser);
      } catch (err) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, [])

  useEffect(() => {
    // Enhanced backend connection test with detailed logging
    const testConnection = async () => {
      console.log('🚀 [APP] Starting enhanced backend connection test...');
      console.log('🔍 [APP] Backend URL:', 'https://no-code-app-8a7f8c95-d9de-48d2-8f91-2d4eac7d41e6.vercel.app');
      console.log('🔍 [APP] App ID:', '8a7f8c95-d9de-48d2-8f91-2d4eac7d41e6');
      
      setConnectionStatus('Testing connection...');
      
      const result = await testBackendConnection(3);
      setBackendConnected(result.success);
      
      if (result.success) {
        console.log('✅ [APP] Backend connection successful - proceeding with app initialization');
        setConnectionStatus('Connected');
        
        // Test Manifest SDK connection
        console.log('🔍 [APP] Testing Manifest SDK connection...');
        try {
          const manifest = createManifestWithLogging('8a7f8c95-d9de-48d2-8f91-2d4eac7d41e6');
          console.log('✅ [APP] Manifest SDK initialized successfully');
        } catch (error) {
          console.error('❌ [APP] Manifest SDK initialization failed:', error);
          setConnectionStatus('SDK Error');
        }
      } else {
        console.error('❌ [APP] Backend connection failed - app may not work properly');
        console.error('❌ [APP] Connection error:', result.error);
        setConnectionStatus('Connection Failed');
      }
    };
    
    testConnection();
  }, []);;

  const handleLogin = async (email, password) => {
    setError(null);
    try {
      await manifest.login(email, password);
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      console.error('Login error:', err);
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setItems([]);
  };

  const loadItems = async () => {
    if (!user) return;
    try {
      const response = await manifest.from('Item').find({
        filter: { ownerId: user.id },
        sort: { createdAt: 'desc' },
        include: ['owner']
      });
      setItems(response.data);
    } catch (err) {
      console.error('Failed to load items:', err);
      setError('Could not load your items.');
    }
  };

  const createItem = async (itemData) => {
    try {
      const newItem = await manifest.from('Item').create(itemData);
      setItems([newItem, ...items]);
    } catch (err) {
      console.error('Failed to create item:', err);
      setError('Could not create the item. Please try again.');
    }
  };

  const deleteItem = async (itemId) => {
    try {
      await manifest.from('Item').delete(itemId);
      setItems(items.filter(item => item.id !== itemId));
    } catch (err) {
      console.error('Failed to delete item:', err);
      setError('Could not delete the item. Please try again.');
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
      {/* Enhanced Backend Connection Status Indicator */}
      <div className="fixed top-4 right-4 z-50">
        <div className={`px-3 py-2 rounded-lg text-xs font-medium shadow-lg ${backendConnected ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-red-100 text-red-800 border border-red-200'}`}>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span>{backendConnected ? '✅ Backend Connected' : '❌ Backend Disconnected'}</span>
          </div>
          <div className="text-xs opacity-75 mt-1">{connectionStatus}</div>
        </div>
      </div>
      
        <div className="text-gray-500">Loading application...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {user ? (
        <DashboardPage
          user={user}
          items={items}
          onLogout={handleLogout}
          onLoadItems={loadItems}
          onCreateItem={createItem}
          onDeleteItem={deleteItem}
          error={error}
        />
      ) : (
        <LandingPage onLogin={handleLogin} error={error} />
      )}
    </div>
  );
}

export default App;

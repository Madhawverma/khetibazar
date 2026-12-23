import React, { useState } from 'react';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <LoginScreen onLogin={(data) => setUser(data)} />;
  }

  return <HomeScreen user={user} onLogout={() => setUser(null)} />;
}

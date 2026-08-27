// TH1 | 23686861 | LE THI NGOC DUNG | #STAMP

import React from 'react';
import {
  StatusBar,
} from 'react-native';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

// THAY ĐỔI 1: Thay '@screens/HomeScreen' bằng đường dẫn thực tế (ví dụ: './src/screens/HomeScreen')
import HomeScreen from './src/screens/HomeScreen';

// THAY ĐỔI 2: Thay '@contexts/ThemeContext' bằng đường dẫn thực tế (ví dụ: './src/contexts/ThemeContext')
import {
  ThemeProvider,
  useTheme,
} from './src/contexts/ThemeContext';

function AppContent() {
  const { mode } = useTheme();

  return (
    <>
      <StatusBar
        barStyle={
          mode === 'dark'
            ? 'light-content'
            : 'dark-content'
        }
      />

      <HomeScreen />
    </>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
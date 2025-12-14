import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { QueryClientProvider } from '@tanstack/react-query';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/theme/useTheme';
import { AuthProvider } from './src/hooks/useAuth';
import { queryClient } from './src/query/queryClient';

const App: React.FC = () => {
  const [fontsLoaded] = useFonts({
    'ObjektivMk1-Regular': require('./assets/fonts/ObjektivMk1_Trial_Rg.ttf'),
    'ObjektivMk1-Medium': require('./assets/fonts/ObjektivMk1_Trial_Md.ttf'),
    'ObjektivMk1-Bold': require('./assets/fonts/ObjektivMk1_Trial_Bd.ttf'),
    'ObjektivMk1-XBold': require('./assets/fonts/ObjektivMk1_Trial_XBd.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AuthProvider>
            <RootNavigator />
          </AuthProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
};

export default App;

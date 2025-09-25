import { Tabs } from 'expo-router';
import { StatusBar, useColorScheme } from 'react-native';
import { Home, List, PlusCircle, Settings,Shield } from 'lucide-react-native';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { DeviceProvider } from '@/context/DeviceContext';
import '../global.css';

export default function AppLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
    const { isDarkMode } = useTheme();
  

  return (
    <ThemeProvider>
      <DeviceProvider>
      <StatusBar barStyle={!isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={!isDarkMode ? '#1f2937' : '#ffffff'} />

        <Tabs
          screenOptions={{
            tabBarActiveTintColor: '#3b82f6',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              backgroundColor: isDark ? '#1f2937' : '#ffffff',
            },
            headerStyle: {
              backgroundColor: isDark ? '#1f2937' : '#ffffff',
            },
            headerTintColor: isDark ? '#ffffff' : '#000000',
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Home',
              tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="devices"
            options={{
              title: 'Devices',
              tabBarIcon: ({ color, size }) => <List size={size} color={color} />,
              headerShown: false,
            }}
          />
          <Tabs.Screen
            name="add"
            options={{
              title: 'Add',
              tabBarIcon: ({ color, size }) => <PlusCircle size={size} color={color} />,
              headerShown: false,
            }}
          />
            <Tabs.Screen
            name="security"
            options={{
              title: 'Security',
              tabBarIcon: ({ color, size }) => <Shield size={size} color={color} />,
            }}
          />
          <Tabs.Screen
            name="settings"
            options={{
              title: 'Settings',
              tabBarIcon: ({ color, size }) => <Settings size={size} color={color} />,
            }}
          />
            
        </Tabs>
      </DeviceProvider>
    </ThemeProvider>
  );
}
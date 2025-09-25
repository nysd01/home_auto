import React from 'react';
import { View, Text, Switch, TouchableOpacity, ScrollView } from 'react-native';
import { Moon, Sun, Bell, Shield, HelpCircle, Info, LogOut } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';

export default function SettingsScreen() {
  const { isDarkMode, toggleTheme } = useTheme();
  
  const settingsSections = [
    {
      title: 'Appearance',
      settings: [
        {
          id: 'darkMode',
          title: 'Dark Mode',
          description: 'Toggle dark mode on or off',
          icon: isDarkMode ? Moon : Sun,
          type: 'switch',
          value: isDarkMode,
          onValueChange: toggleTheme,
        },
      ],
    },
    {
      title: 'Notifications',
      settings: [
        {
          id: 'pushNotifications',
          title: 'Push Notifications',
          description: 'Receive alerts on your device',
          icon: Bell,
          type: 'switch',
          value: true,
          onValueChange: () => {},
        },
        {
          id: 'emailNotifications',
          title: 'Email Notifications',
          description: 'Receive alerts via email',
          icon: Bell,
          type: 'switch',
          value: false,
          onValueChange: () => {},
        },
      ],
    },
    {
      title: 'Security',
      settings: [
        {
          id: 'biometricAuth',
          title: 'Biometric Authentication',
          description: 'Use Face ID or Touch ID',
          icon: Shield,
          type: 'switch',
          value: true,
          onValueChange: () => {},
        },
        {
          id: 'locationTracking',
          title: 'Location Tracking',
          description: 'Allow app to use your location',
          icon: Shield,
          type: 'switch',
          value: true,
          onValueChange: () => {},
        },
      ],
    },
    {
      title: 'Support',
      settings: [
        {
          id: 'help',
          title: 'Help Center',
          description: 'Get help with the app',
          icon: HelpCircle,
          type: 'button',
          onPress: () => {},
        },
        {
          id: 'about',
          title: 'About',
          description: 'App version and information',
          icon: Info,
          type: 'button',
          onPress: () => {},
        },
      ],
    },
  ];

  return (
    <ScrollView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Profile Section */}
      <View className={`p-4 rounded-xl mb-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
        <View className="flex-row items-center">
          <View className="w-16 h-16 rounded-full bg-blue-500 mr-4" />
          <View>
            <Text className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              John Doe
            </Text>
            <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              john.doe@example.com
            </Text>
          </View>
        </View>
        
        <TouchableOpacity 
          className={`mt-4 p-2 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} items-center`}
        >
          <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            Edit Profile
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* Settings Sections */}
      {settingsSections.map((section) => (
        <View 
          key={section.title} 
          className={`p-4 rounded-xl mb-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
        >
          <Text className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            {section.title}
          </Text>
          
          {section.settings.map((setting) => {
            const Icon = setting.icon;
            
            return (
              <View 
                key={setting.id} 
                className={`flex-row items-center justify-between py-3 ${
                  setting.id !== section.settings[section.settings.length - 1].id 
                    ? (isDarkMode ? 'border-b border-gray-700' : 'border-b border-gray-200') 
                    : ''
                }`}
              >
                <View className="flex-row items-center">
                  <View 
                    className={`p-2 rounded-lg mr-3 ${
                      isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}
                  >
                    <Icon size={20} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
                  </View>
                  <View>
                    <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                      {setting.title}
                    </Text>
                    <Text className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {setting.description}
                    </Text>
                  </View>
                </View>
                
                {setting.type === 'switch' ? (
                  <Switch
                    value={setting.value}
                    onValueChange={setting.onValueChange}
                    trackColor={{ 
                      false: isDarkMode ? '#4b5563' : '#d1d5db', 
                      true: isDarkMode ? '#3b82f6' : '#60a5fa' 
                    }}
                    thumbColor="#ffffff"
                  />
                ) : (
                  <TouchableOpacity onPress={setting.onPress}>
                    <Text className={`${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      View
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </View>
      ))}
      
      {/* Logout Button */}
      <TouchableOpacity 
        className={`p-4 rounded-xl mb-4 ${isDarkMode ? 'bg-red-900' : 'bg-red-100'} flex-row items-center justify-center`}
      >
        <LogOut size={20} color={isDarkMode ? '#f87171' : '#ef4444'} />
        <Text className={`ml-2 font-medium ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>
          Log Out
        </Text>
      </TouchableOpacity>
      
      <Text className={`text-center mb-4 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
        App Version 1.0.0
      </Text>
    </ScrollView>
  );
}
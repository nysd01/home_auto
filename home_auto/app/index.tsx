import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { router } from 'expo-router';
import { Sun, Moon, Thermometer, Lock, Video, Speaker,Home } from 'lucide-react-native';
import { useDevices } from '@/context/DeviceContext';
import { useTheme } from '@/context/ThemeContext';
import '../global.css';
import { toggleLED } from '../services/api';


export default function HomeScreen() {
  const { devices, toggleDevice } = useDevices();
  const { isDarkMode } = useTheme();
    const [arduinoLED, setArduinoLED] = useState(false); // false = OFF by default

  
  // Count active devices
  const activeDevices = devices.filter(device => device.isOn).length;
  
  // Group devices by room
  const devicesByRoom = devices.reduce((acc, device) => {
    if (!acc[device.room]) {
      acc[device.room] = [];
    }
    acc[device.room].push(device);
    return acc;
  }, {} as Record<string, typeof devices>);

  const getDeviceIcon = (type: string, size: number, color: string) => {
    switch (type) {
      case 'light':
        return <Sun size={size} color={color} />;
      case 'thermostat':
        return <Thermometer size={size} color={color} />;
      case 'lock':
        return <Lock size={size} color={color} />;
      case 'camera':
        return <Video size={size} color={color} />;
      case 'speaker':
        return <Speaker size={size} color={color} />;
      default:
        return <Home size={size} color={color} />;
    }
  };

  return (
    <ScrollView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <View className="flex-row justify-between items-center mb-6">
        <View>
          <Text className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            Welcome Home
          </Text>
          <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {activeDevices} devices active
          </Text>
        </View>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/100' }} 
          className="w-10 h-10 rounded-full"
        />
      </View>

      {/* Quick Actions */}
      <View className="mb-6">
        <Text className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Quick Actions
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
<TouchableOpacity
  className={`mr-3 p-4 rounded-xl ${isDarkMode ? 'bg-green-900' : 'bg-green-100'}`}
  onPress={() => {
    const lights = devices.filter(d => d.type === 'light');
    const anyOff = lights.some(d => !d.isOn);

    if (anyOff || !arduinoLED) {
      lights.forEach(d => {
        if (!d.isOn) toggleDevice(d.id);
      });
      toggleLED('ON');
      setArduinoLED(true);
    } else {
      lights.forEach(d => {
        if (d.isOn) toggleDevice(d.id);
      });
      toggleLED('OFF');
      setArduinoLED(false);
    }
  }}
>
  <Sun size={24} color={isDarkMode ? '#86efac' : '#22c55e'} />
  <Text className={`mt-2 ${isDarkMode ? 'text-green-300' : 'text-green-700'}`}>
    All Lights
  </Text>
</TouchableOpacity>

          <TouchableOpacity 
            className={`mr-3 p-4 rounded-xl ${isDarkMode ? 'bg-red-900' : 'bg-red-100'}`}
            onPress={() => {
              // Toggle security devices
              devices
                .filter(d => (d.type === 'lock' || d.type === 'camera'))
                .forEach(d => toggleDevice(d.id));
            }}
          >
            <Lock size={24} color={isDarkMode ? '#f87171' : '#ef4444'} />
            <Text className={`mt-2 ${isDarkMode ? 'text-red-300' : 'text-red-700'}`}>Security</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            className={`mr-3 p-4 rounded-xl ${isDarkMode ? 'bg-green-900' : 'bg-green-100'}`}
            onPress={() => {
              // Navigate to thermostat
              const thermostat = devices.find(d => d.type === 'thermostat');
              if (thermostat) {
                router.push(`/devices/${thermostat.id}`);
              }
            }}
          >
            <Thermometer size={24} color={isDarkMode ? '#86efac' : '#22c55e'} />
            <Text className={`mt-2 ${isDarkMode ? 'text-green-300' : 'text-green-700'}`}>Climate</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Rooms */}
      <View>
        <Text className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Rooms
        </Text>
        
        {Object.entries(devicesByRoom).map(([room, roomDevices]) => (
          <TouchableOpacity 
            key={room}
            className={`mb-3 p-4 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
            onPress={() => router.push('/devices')}
          >
            <View className="flex-row justify-between items-center">
              <Text className={`text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                {room}
              </Text>
              <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {roomDevices.length} devices
              </Text>
            </View>
            
            <View className="flex-row mt-2">
              {roomDevices.slice(0, 3).map(device => (
                <View key={device.id} className="mr-3 items-center">
                  {getDeviceIcon(
                    device.type, 
                    20, 
                    device.isOn 
                      ? (isDarkMode ? '#60a5fa' : '#3b82f6') 
                      : (isDarkMode ? '#6b7280' : '#9ca3af')
                  )}
                  <Text 
                    className={`text-xs mt-1 ${
                      device.isOn 
                        ? (isDarkMode ? 'text-blue-300' : 'text-blue-600') 
                        : (isDarkMode ? 'text-gray-400' : 'text-gray-500')
                    }`}
                  >
                    {device.name.split(' ').pop()}
                  </Text>
                </View>
              ))}
              {roomDevices.length > 3 && (
                <View className="items-center justify-center">
                  <Text className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    +{roomDevices.length - 3} more
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
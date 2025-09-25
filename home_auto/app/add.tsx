import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Sun, Thermometer, Lock, Video, Speaker } from 'lucide-react-native';
import { useDevices } from '@/context/DeviceContext';
import { useTheme } from '@/context/ThemeContext';

export default function AddDeviceScreen() {
  const { addDevice, loading, error } = useDevices();
  const { isDarkMode } = useTheme();
  
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [type, setType] = useState<'light' | 'thermostat' | 'lock' | 'camera' | 'speaker'>('light');
  
  const deviceTypes = [
    { type: 'light', label: 'Light', icon: Sun },
    { type: 'thermostat', label: 'Thermostat', icon: Thermometer },
    { type: 'lock', label: 'Lock', icon: Lock },
    { type: 'camera', label: 'Camera', icon: Video },
    { type: 'speaker', label: 'Speaker', icon: Speaker },
  ];
  
  const rooms = [
    'Living Room',
    'Kitchen',
    'Bedroom',
    'Bathroom',
    'Office',
    'Dining Room',
    'Entrance',
  ];
  
  const handleAddDevice = async () => {
    if (name.trim() && room) {
      await addDevice({
        name,
        room,
        type,
        isOn: false,
        value: type === 'thermostat' ? 72 : undefined,
        icon: type,
      });
      
      if (!error) {
        router.back();
      }
    }
  };

  return (
    <ScrollView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}
      contentContainerStyle={{ padding: 16 }}
    >
      {error && (
        <View className={`p-3 mb-4 rounded-lg ${isDarkMode ? 'bg-red-900/20 border border-red-800' : 'bg-red-50 border border-red-200'}`}>
          <Text className={isDarkMode ? 'text-red-400' : 'text-red-600'}>{error}</Text>
        </View>
      )}
      
      {/* Device Name */}
      <View className="mb-6">
        <Text className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Device Name
        </Text>
        <TextInput
          className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
          placeholder="Enter device name"
          placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
          value={name}
          onChangeText={setName}
        />
      </View>
      
      {/* Device Type */}
      <View className="mb-6">
        <Text className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Device Type
        </Text>
        <View className="flex-row flex-wrap">
          {deviceTypes.map((device) => {
            const Icon = device.icon;
            const isSelected = type === device.type;
            
            return (
              <TouchableOpacity
                key={device.type}
                className={`mr-2 mb-2 p-3 rounded-lg items-center ${
                  isSelected 
                    ? (isDarkMode ? 'bg-blue-900' : 'bg-blue-100') 
                    : (isDarkMode ? 'bg-gray-800' : 'bg-white')
                }`}
                onPress={() => setType(device.type as any)}
              >
                <Icon 
                  size={24} 
                  color={
                    isSelected 
                      ? (isDarkMode ? '#60a5fa' : '#3b82f6') 
                      : (isDarkMode ? '#9ca3af' : '#6b7280')
                  } 
                />
                <Text 
                  className={`mt-1 ${
                    isSelected 
                      ? (isDarkMode ? 'text-blue-300' : 'text-blue-700') 
                      : (isDarkMode ? 'text-gray-300' : 'text-gray-700')
                  }`}
                >
                  {device.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      
      {/* Room */}
      <View className="mb-6">
        <Text className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Room
        </Text>
        <View className="flex-row flex-wrap">
          {rooms.map((roomName) => {
            const isSelected = room === roomName;
            
            return (
              <TouchableOpacity
                key={roomName}
                className={`mr-2 mb-2 py-2 px-3 rounded-lg ${
                  isSelected 
                    ? (isDarkMode ? 'bg-blue-900' : 'bg-blue-100') 
                    : (isDarkMode ? 'bg-gray-800' : 'bg-white')
                }`}
                onPress={() => setRoom(roomName)}
              >
                <Text 
                  className={
                    isSelected 
                      ? (isDarkMode ? 'text-blue-300' : 'text-blue-700') 
                      : (isDarkMode ? 'text-gray-300' : 'text-gray-700')
                  }
                >
                  {roomName}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      
      {/* Add Button */}
      <TouchableOpacity
        className={`p-4 rounded-lg ${
          name.trim() && room && !loading
            ? (isDarkMode ? 'bg-blue-600' : 'bg-blue-500') 
            : (isDarkMode ? 'bg-gray-700' : 'bg-gray-300')
        } items-center`}
        onPress={handleAddDevice}
        disabled={!name.trim() || !room || loading}
      >
        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text 
            className={`font-semibold ${
              name.trim() && room 
                ? 'text-white' 
                : (isDarkMode ? 'text-gray-400' : 'text-gray-500')
            }`}
          >
            Add Device
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
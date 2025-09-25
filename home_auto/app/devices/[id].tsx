import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Sun, Thermometer, Lock, Video, Speaker, ChevronUp, ChevronDown, Clock, Trash2 } from 'lucide-react-native';
import Slider from '@react-native-community/slider';
import { useDevices } from '../../context/DeviceContext';
import { useTheme } from '../../context/ThemeContext';

export default function DeviceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { toggleDevice, updateDeviceValue, getDeviceById, deleteDevice, loading, error } = useDevices();
  const { isDarkMode } = useTheme();
  
  // Get the device data
  const currentDevice = getDeviceById(id);
  
  // Handle loading and error states
  if (loading && !currentDevice) {
    return (
      <View className={`flex-1 p-4 items-center justify-center ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
        <ActivityIndicator size="large" color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
        <Text className={`mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          Loading device...
        </Text>
      </View>
    );
  }
  
  if (!currentDevice) {
    return (
      <View className={`flex-1 p-4 items-center justify-center ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
        <Text className={`${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Device not found</Text>
        <TouchableOpacity 
          className={`mt-4 p-3 rounded-lg ${isDarkMode ? 'bg-blue-600' : 'bg-blue-500'}`}
          onPress={() => router.back()}
        >
          <Text className="text-white">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }
  
  // Local state for the device value (for sliders)
  const [value, setValue] = useState(currentDevice.value || 0);
  
  // Update local state when device changes
  useEffect(() => {
    setValue(currentDevice.value || 0);
  }, [currentDevice]);
  
  const handleDeleteDevice = async () => {
    await deleteDevice(currentDevice.id);
    if (!error) {
      router.back();
    }
  };
  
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
        return null;
    }
  };

  const renderDeviceControls = () => {
    switch (currentDevice.type) {
      case 'light':
        return (
          <View className="mt-6">
            <Text className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              Brightness
            </Text>
            <Slider
              style={{ height: 40 }}
              minimumValue={0}
              maximumValue={100}
              value={value}
              onValueChange={setValue}
              onSlidingComplete={(val) => updateDeviceValue(currentDevice.id, val)}
              minimumTrackTintColor={isDarkMode ? '#60a5fa' : '#3b82f6'}
              maximumTrackTintColor={isDarkMode ? '#4b5563' : '#d1d5db'}
              thumbTintColor={isDarkMode ? '#60a5fa' : '#3b82f6'}
            />
            <View className="flex-row justify-between">
              <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>0%</Text>
              <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{Math.round(value)}%</Text>
              <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>100%</Text>
            </View>
          </View>
        );
      
      case 'thermostat':
        return (
          <View className="mt-6 items-center">
            <View className={`w-48 h-48 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'} items-center justify-center shadow-md`}>
              <Text className={`text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                {Math.round(value)}°
              </Text>
            </View>
            
            <View className="flex-row mt-6 w-48 justify-between">
              <TouchableOpacity
                className={`p-3 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                onPress={() => {
                  const newValue = Math.max(60, value - 1);
                  setValue(newValue);
                  updateDeviceValue(currentDevice.id, newValue);
                }}
              >
                <ChevronDown size={24} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
              </TouchableOpacity>
              
              <TouchableOpacity
                className={`p-3 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}
                onPress={() => {
                  const newValue = Math.min(90, value + 1);
                  setValue(newValue);
                  updateDeviceValue(currentDevice.id, newValue);
                }}
              >
                <ChevronUp size={24} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
              </TouchableOpacity>
            </View>
          </View>
        );
      
      case 'lock':
        return (
          <View className="mt-6 items-center">
            <TouchableOpacity
              className={`p-8 rounded-full ${
                currentDevice.isOn 
                  ? (isDarkMode ? 'bg-green-900' : 'bg-green-100') 
                  : (isDarkMode ? 'bg-red-900' : 'bg-red-100')
              }`}
              onPress={() => toggleDevice(currentDevice.id)}
            >
              <Lock 
                size={48} 
                color={
                  currentDevice.isOn 
                    ? (isDarkMode ? '#86efac' : '#22c55e') 
                    : (isDarkMode ? '#f87171' : '#ef4444')
                } 
              />
            </TouchableOpacity>
            
            <Text className={`mt-4 text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {currentDevice.isOn ? 'Locked' : 'Unlocked'}
            </Text>
          </View>
        );
      
      case 'camera':
        return (
          <View className="mt-6">
            <View className={`aspect-video rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'} items-center justify-center`}>
              {currentDevice.isOn ? (
                <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Live Camera Feed
                </Text>
              ) : (
                <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Camera is off
                </Text>
              )}
            </View>
            
            <TouchableOpacity
              className={`mt-4 p-3 rounded-lg flex-row items-center justify-center ${
                currentDevice.isOn 
                  ? (isDarkMode ? 'bg-red-600' : 'bg-red-500') 
                  : (isDarkMode ? 'bg-green-600' : 'bg-green-500')
              }`}
              onPress={() => toggleDevice(currentDevice.id)}
            >
              <Text className="text-white font-medium">
                {currentDevice.isOn ? 'Turn Off Camera' : 'Turn On Camera'}
              </Text>
            </TouchableOpacity>
          </View>
        );
      
      default:
        return (
          <View className="mt-6 items-center">
            <TouchableOpacity
              className={`p-6 rounded-full ${
                currentDevice.isOn 
                  ? (isDarkMode ? 'bg-blue-900' : 'bg-blue-100') 
                  : (isDarkMode ? 'bg-gray-700' : 'bg-gray-200')
              }`}
              onPress={() => toggleDevice(currentDevice.id)}
            >
              {getDeviceIcon(
                currentDevice.type, 
                36, 
                currentDevice.isOn 
                  ? (isDarkMode ? '#60a5fa' : '#3b82f6') 
                  : (isDarkMode ? '#9ca3af' : '#6b7280')
              )}
            </TouchableOpacity>
            
            <Text className={`mt-4 text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {currentDevice.isOn ? 'On' : 'Off'}
            </Text>
          </View>
        );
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
      
      {/* Device Header */}
      <View className={`p-4 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
        <View className="flex-row items-center">
          <View 
            className={`p-3 rounded-lg mr-3 ${
              currentDevice.isOn 
                ? (isDarkMode ? 'bg-blue-900' : 'bg-blue-100') 
                : (isDarkMode ? 'bg-gray-700' : 'bg-gray-200')
            }`}
          >
            {getDeviceIcon(
              currentDevice.type, 
              28, 
              currentDevice.isOn 
                ? (isDarkMode ? '#60a5fa' : '#3b82f6') 
                : (isDarkMode ? '#9ca3af' : '#6b7280')
            )}
          </View>
          <View>
            <Text className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {currentDevice.name}
            </Text>
            <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {currentDevice.room}
            </Text>
          </View>
        </View>
        
        <View className="mt-4 flex-row justify-between">
          <TouchableOpacity
            className={`flex-1 py-2 rounded-lg mr-2 ${
              currentDevice.isOn 
                ? (isDarkMode ? 'bg-blue-600' : 'bg-blue-500') 
                : (isDarkMode ? 'bg-gray-700' : 'bg-gray-300')
            } items-center`}
            onPress={() => toggleDevice(currentDevice.id)}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <Text className="text-white font-medium">
                {currentDevice.isOn ? 'Turn Off' : 'Turn On'}
              </Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity
            className={`flex-1 py-2 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} items-center`}
          >
            <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              Schedule
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Device Controls */}
      <View className={`mt-4 p-4 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
        {renderDeviceControls()}
      </View>
      
      {/* Device History */}
      <View className={`mt-4 p-4 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
        <Text className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          Activity History
        </Text>
        
        {[
          { time: '10:30 AM', action: 'Turned On', user: 'You' },
          { time: '08:15 AM', action: 'Turned Off', user: 'Automatic' },
          { time: 'Yesterday', action: 'Turned On', user: 'You' },
        ].map((activity, index) => (
          <View 
            key={index} 
            className={`flex-row items-center py-2 ${
              index < 2 ? (isDarkMode ? 'border-b border-gray-700' : 'border-b border-gray-200') : ''
            }`}
          >
            <Clock size={16} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
            <Text className={`ml-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {activity.time}
            </Text>
            <Text className={`ml-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {activity.action}
            </Text>
            <Text className={`ml-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {activity.user}
            </Text>
          </View>
        ))}
      </View>
      
      {/* Delete Device Button */}
      <TouchableOpacity
        className={`mt-4 p-4 rounded-lg bg-red-500 items-center`}
        onPress={handleDeleteDevice}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#ffffff" />
        ) : (
          <View className="flex-row items-center">
            <Trash2 size={20} color="#ffffff" />
            <Text className="text-white font-medium ml-2">
              Delete Device
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
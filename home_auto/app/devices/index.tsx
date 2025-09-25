import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, ActivityIndicator, RefreshControl } from 'react-native';
import { router } from 'expo-router';
import { Sun, Thermometer, Lock, Video, Speaker, Search, Plus, RefreshCw } from 'lucide-react-native';
import { useDevices, DeviceType } from '../../context/DeviceContext';
import { useTheme } from '../../context/ThemeContext';
import { toggleLED } from '../../services/api';

export default function DevicesScreen() {
  const { devices, loading, error, toggleDevice, refreshDevices } = useDevices();
  const { isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  
  const filteredDevices = devices.filter(device => 
    device.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    device.room.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshDevices();
    setRefreshing(false);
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

  const renderDeviceItem = ({ item }: { item: DeviceType }) => (
    <TouchableOpacity
      className={`mb-3 p-4 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
      onPress={() => router.push(`/devices/${item.id}`)}
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center">
          <View 
            className={`p-2 rounded-lg mr-3 ${
              item.isOn 
                ? (isDarkMode ? 'bg-blue-900' : 'bg-blue-100') 
                : (isDarkMode ? 'bg-gray-700' : 'bg-gray-200')
            }`}
          >
            {getDeviceIcon(
              item.type, 
              24, 
              item.isOn 
                ? (isDarkMode ? '#60a5fa' : '#3b82f6') 
                : (isDarkMode ? '#9ca3af' : '#6b7280')
            )}
          </View>
          <View>
            <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {item.name}
            </Text>
            <Text className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {item.room}
            </Text>
          </View>
        </View>
        
        <TouchableOpacity
          className={`w-12 h-6 rounded-full ${
            item.isOn 
              ? (isDarkMode ? 'bg-blue-600' : 'bg-blue-500') 
              : (isDarkMode ? 'bg-gray-700' : 'bg-gray-300')
          } justify-center`}
          onPress={() => toggleDevice(item.id)}
        >
          <View 
            className={`w-5 h-5 rounded-full bg-white absolute ${
              item.isOn ? 'right-1' : 'left-1'
            }`} 
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className={`flex-1 p-4 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      {/* Header with Refresh */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
          My Devices
        </Text>
        
        <TouchableOpacity 
          className="p-2 rounded-full"
          onPress={onRefresh}
          disabled={loading}
        >
          {loading && !refreshing ? (
            <ActivityIndicator size="small" color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
          ) : (
            <RefreshCw size={20} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
          )}
        </TouchableOpacity>
      </View>
      
      {error && (
        <View className={`p-3 mb-4 rounded-lg ${isDarkMode ? 'bg-red-900/20 border border-red-800' : 'bg-red-50 border border-red-200'}`}>
          <Text className={isDarkMode ? 'text-red-400' : 'text-red-600'}>{error}</Text>
        </View>
      )}
      
      {/* Search Bar */}
      <View className={`flex-row items-center mb-4 px-3 py-2 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <Search size={20} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
        <TextInput
          className={`flex-1 ml-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}
          placeholder="Search devices..."
          placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      {/* Add Device Button */}
      <TouchableOpacity 
        className={`mb-4 p-3 rounded-lg flex-row items-center justify-center ${isDarkMode ? 'bg-blue-600' : 'bg-blue-500'}`}
        onPress={() => router.push('/devices/add')}
      >
        <Plus size={20} color="#ffffff" />
        <Text className="text-white font-medium ml-2">Add New Device</Text>
      </TouchableOpacity>
      



      {/* Devices List */}
      {loading && devices.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
          <Text className={`mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Loading devices...
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredDevices}
          renderItem={renderDeviceItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#3b82f6']}
              tintColor={isDarkMode ? '#60a5fa' : '#3b82f6'}
            />
          }
          ListEmptyComponent={
            <View className="items-center justify-center py-8">
              <Text className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {searchQuery ? 'No devices found matching your search' : 'No devices found. Add your first device!'}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}
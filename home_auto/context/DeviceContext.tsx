import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchDevices, createDevice, updateDevice, deleteDevice, logAction } from '../services/api';

export type DeviceType = {
  id: string;
  name: string;
  type: 'light' | 'thermostat' | 'lock' | 'camera' | 'speaker';
  room: string;
  isOn: boolean;
  value?: number; // For dimmers, thermostats, etc.
  icon: string;
};

type DeviceContextType = {
  devices: DeviceType[];
  loading: boolean;
  error: string | null;
  addDevice: (device: Omit<DeviceType, 'id'>) => Promise<void>;
  toggleDevice: (id: string) => Promise<void>;
  updateDeviceValue: (id: string, value: number) => Promise<void>;
  getDeviceById: (id: string) => DeviceType | undefined;
  refreshDevices: () => Promise<void>;
  deleteDevice: (id: string) => Promise<void>;
};

const DeviceContext = createContext<DeviceContextType>({
  devices: [],
  loading: false,
  error: null,
  addDevice: async () => {},
  toggleDevice: async () => {},
  updateDeviceValue: async () => {},
  getDeviceById: () => undefined,
  refreshDevices: async () => {},
  deleteDevice: async () => {},
});

export const useDevices = () => useContext(DeviceContext);

export const DeviceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [devices, setDevices] = useState<DeviceType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch devices on component mount
  useEffect(() => {
    refreshDevices();
  }, []);

  const refreshDevices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchDevices();
      setDevices(data);
    } catch (err) {
      console.error('Error fetching devices:', err);
      setError('Failed to load devices. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const addDevice = async (device: Omit<DeviceType, 'id'>) => {
    try {
      setLoading(true);
      const newDevice = await createDevice(device);
      setDevices(prev => [...prev, newDevice]);
      await logAction(newDevice.id, 'created');
    } catch (err) {
      console.error('Error adding device:', err);
      setError('Failed to add device. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleDevice = async (id: string) => {
    try {
      const device = devices.find(d => d.id === id);
      if (!device) return;
      
      const updatedDevice = await updateDevice(id, { isOn: !device.isOn });
      
      setDevices(prev =>
        prev.map(device =>
          device.id === id ? updatedDevice : device
        )
      );
      
      await logAction(id, updatedDevice.isOn ? 'turned-on' : 'turned-off');
    } catch (err) {
      console.error('Error toggling device:', err);
      setError('Failed to update device. Please try again.');
    }
  };

  const updateDeviceValue = async (id: string, value: number) => {
    try {
      const updatedDevice = await updateDevice(id, { value });
      
      setDevices(prev =>
        prev.map(device =>
          device.id === id ? updatedDevice : device
        )
      );
      
      await logAction(id, 'value-changed');
    } catch (err) {
      console.error('Error updating device value:', err);
      setError('Failed to update device value. Please try again.');
    }
  };

  const removeDevice = async (id: string) => {
    try {
      await deleteDevice(id);
      setDevices(prev => prev.filter(device => device.id !== id));
      await logAction(id, 'deleted');
    } catch (err) {
      console.error('Error deleting device:', err);
      setError('Failed to delete device. Please try again.');
    }
  };

  const getDeviceById = (id: string) => {
    return devices.find(device => device.id === id);
  };

  return (
    <DeviceContext.Provider
      value={{
        devices,
        loading,
        error,
        addDevice,
        toggleDevice,
        updateDeviceValue,
        getDeviceById,
        refreshDevices,
        deleteDevice: removeDevice,
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
};
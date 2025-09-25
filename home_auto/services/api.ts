import axios from 'axios';
import { DeviceType } from '../context/DeviceContext';

// ========== 🔗 API Base Setup ==========
const API_URL = 'https://homeautomation-production.up.railway.app';
const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ========== 💡 Device Management ==========

// Get all devices
export const fetchDevices = async (): Promise<DeviceType[]> => {
  const response = await api.get('/devices');
  return response.data.map((device: any) => ({
    id: device.id,
    name: device.name,
    type: device.type,
    room: device.room,
    isOn: device.is_on,
    icon: getIconForType(device.type),
    value: device.value || undefined,
  }));
};

// Get single device
export const fetchDevice = async (id: string): Promise<DeviceType> => {
  const response = await api.get(`/devices/${id}`);
  const device = response.data;
  return {
    id: device.id,
    name: device.name,
    type: device.type,
    room: device.room,
    isOn: device.is_on,
    icon: getIconForType(device.type),
    value: device.value || undefined,
  };
};

// Create device
export const createDevice = async (device: Omit<DeviceType, 'id'>): Promise<DeviceType> => {
  const backendDevice = {
    id: generateId(),
    name: device.name,
    type: device.type,
    room: device.room,
    is_on: device.isOn,
    value: device.value,
  };
  const response = await api.post('/devices', backendDevice);
  const newDevice = response.data;

  return {
    id: newDevice.id,
    name: newDevice.name,
    type: newDevice.type,
    room: newDevice.room,
    isOn: newDevice.is_on,
    icon: getIconForType(newDevice.type),
    value: newDevice.value || undefined,
  };
};

// Update device
export const updateDevice = async (id: string, data: Partial<DeviceType>): Promise<DeviceType> => {
  const backendData: any = {};
  if (data.name !== undefined) backendData.name = data.name;
  if (data.type !== undefined) backendData.type = data.type;
  if (data.room !== undefined) backendData.room = data.room;
  if (data.isOn !== undefined) backendData.is_on = data.isOn;
  if (data.value !== undefined) backendData.value = data.value;

  const response = await api.patch(`/devices/${id}`, backendData);
  const updatedDevice = response.data;

  return {
    id: updatedDevice.id,
    name: updatedDevice.name,
    type: updatedDevice.type,
    room: updatedDevice.room,
    isOn: updatedDevice.is_on,
    icon: getIconForType(updatedDevice.type),
    value: updatedDevice.value || undefined,
  };
};

// Delete device
export const deleteDevice = async (id: string): Promise<void> => {
  await api.delete(`/devices/${id}`);
};

// ========== 📜 Logs & AI ==========
export const logAction = async (deviceId: string, action: string): Promise<void> => {
  await api.post('/log', { device_id: deviceId, action });
};

export const fetchLogs = async (): Promise<any[]> => {
  const response = await api.get('/log');
  return response.data;
};

export const exportLogs = async (): Promise<any> => {
  const response = await api.get('/log/export');
  return response.data;
};

export const analyzeLogsWithAI = async (prompt: string, logs: any[]): Promise<any> => {
  const response = await api.post('/log/analyze', { prompt, logs });
  return response.data;
};

// ========== 💡 Arduino LED Control ==========
export const toggleLED = async (state: 'ON' | 'OFF') => {
  const arduinoIP = 'http://192.168.137.246'; // Replace with your Arduino IP
  try {
    const response = await fetch(`${arduinoIP}/?LED=${state}`);
    return await response.text();
  } catch (err) {
    console.error('Failed to toggle LED on Arduino:', err);
  }
};

// ========== 🔧 Helpers ==========
const getIconForType = (type: string): string => {
  switch (type) {
    case 'light': return 'lightbulb';
    case 'thermostat': return 'thermometer';
    case 'lock': return 'lock';
    case 'camera': return 'video';
    case 'speaker': return 'speaker';
    default: return 'device-mobile';
  }
};

const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15)
       + Math.random().toString(36).substring(2, 15);
};

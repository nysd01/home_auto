import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';

export default function DevicesLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: isDark ? '#1f2937' : '#ffffff',
        },
        headerTintColor: isDark ? '#ffffff' : '#000000',
        contentStyle: {
          backgroundColor: isDark ? '#111827' : '#f3f4f6',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Devices',
        }}
      />
      <Stack.Screen
        name="[id]"
        options={({ route }) => ({
          title: route.params?.id ? `Device ${route.params.id}` : 'Device Details',
        })}
      />
      <Stack.Screen
        name="add"
        options={{
          title: 'Add Device',
        }}
      />
    </Stack>
  );
}
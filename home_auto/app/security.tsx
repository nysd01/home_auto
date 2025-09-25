import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, TextInput } from 'react-native';
import { Shield, AlertTriangle, Info, RefreshCw, Brain, Send } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { fetchLogs, exportLogs,analyzeLogsWithAI } from '../services/api';

// Add the analyze function to the API service
// const analyzeLogsWithAI = async (prompt: string, logs: any[]) => {
//   try {
//     const response = await fetch('http://localhost:8000/log/analyze', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         prompt: prompt,
//         logs: logs,
//       }),
//     });
//     return await response.json();
//   } catch (error) {
//     console.error('Error analyzing logs:', error);
//     throw error;
//   }
// };

// Severity color mapping
const getSeverityColor = (severity: string, isDark: boolean) => {
  switch (severity.toLowerCase()) {
    case 'high':
      return isDark ? '#f87171' : '#ef4444';
    case 'medium':
      return isDark ? '#fbbf24' : '#f59e0b';
    case 'low':
      return isDark ? '#60a5fa' : '#3b82f6';
    default:
      return isDark ? '#9ca3af' : '#6b7280';
  }
};

export default function SecurityScreen() {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('logs');
  const [logs, setLogs] = useState<any[]>([]);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('Analyze these smart home device logs for security threats and unusual patterns.');

  // Load logs
  const loadLogs = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchLogs();
      setLogs(data);
    } catch (err) {
      console.error('Error fetching logs:', err);
      setError('Failed to load security data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Analyze logs with AI
  const analyzeWithAI = async () => {
    if (logs.length === 0) {
      setError('No logs available for analysis');
      return;
    }

    try {
      setAnalyzing(true);
      setError(null);
      const result = await analyzeLogsWithAI(customPrompt, logs);
      
      if (result.error) {
        setError(`Analysis failed: ${result.error}`);
      } else {
        setAnalysis(result);
        setActiveTab('analysis');
      }
    } catch (err) {
      console.error('Error analyzing logs:', err);
      setError('Failed to analyze logs. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  // Refresh data
  const onRefresh = async () => {
    setRefreshing(true);
    await loadLogs();
  };

  useEffect(() => {
    loadLogs();
  }, []);

  return (
    <ScrollView 
      className={`flex-1 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}
      contentContainerStyle={{ padding: 16 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#3b82f6']}
          tintColor={isDarkMode ? '#60a5fa' : '#3b82f6'}
        />
      }
    >
      {/* Header */}
      <View className="flex-row items-center justify-between mb-6">
        <View className="flex-row items-center">
          <Shield size={24} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
          <Text className={`text-2xl font-bold ml-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
            Security Analysis
          </Text>
        </View>
        
        <TouchableOpacity 
          className="p-2 rounded-full"
          onPress={onRefresh}
          disabled={loading}
        >
          {loading ? (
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
      
      {/* Tab Navigation */}
      <View className="flex-row mb-4">
        <TouchableOpacity
          className={`flex-1 py-2 ${activeTab === 'logs' 
            ? (isDarkMode ? 'bg-gray-800 border-b-2 border-blue-500' : 'bg-white border-b-2 border-blue-500') 
            : (isDarkMode ? 'bg-gray-900' : 'bg-gray-100')}`}
          onPress={() => setActiveTab('logs')}
        >
          <Text 
            className={`text-center font-medium ${
              activeTab === 'logs' 
                ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') 
                : (isDarkMode ? 'text-gray-400' : 'text-gray-600')
            }`}
          >
            Activity Logs
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className={`flex-1 py-2 ${activeTab === 'analysis' 
            ? (isDarkMode ? 'bg-gray-800 border-b-2 border-blue-500' : 'bg-white border-b-2 border-blue-500') 
            : (isDarkMode ? 'bg-gray-900' : 'bg-gray-100')}`}
          onPress={() => setActiveTab('analysis')}
        >
          <Text 
            className={`text-center font-medium ${
              activeTab === 'analysis' 
                ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') 
                : (isDarkMode ? 'text-gray-400' : 'text-gray-600')
            }`}
          >
            AI Analysis
          </Text>
        </TouchableOpacity>
      </View>
      
      {/* Tab Content */}
      <View className={`p-4 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
        {/* Activity Logs */}
        {activeTab === 'logs' && (
          <View>
            <View className="flex-row justify-between items-center mb-4">
              <Text className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Device Activity Logs
              </Text>
              <Text className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {logs.length} entries
              </Text>
            </View>
            
            {/* AI Analysis Prompt */}
            <View className="mb-4">
              <Text className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                Analysis Prompt:
              </Text>
              <TextInput
                className={`p-3 rounded-lg border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300 text-gray-800'}`}
                placeholder="Enter your analysis prompt..."
                placeholderTextColor={isDarkMode ? '#9ca3af' : '#6b7280'}
                value={customPrompt}
                onChangeText={setCustomPrompt}
                multiline
                numberOfLines={3}
              />
            </View>
            
            {/* Analyze Button */}
            <TouchableOpacity
              className={`mb-4 p-3 rounded-lg flex-row items-center justify-center ${
                logs.length > 0 && !analyzing
                  ? (isDarkMode ? 'bg-blue-600' : 'bg-blue-500') 
                  : (isDarkMode ? 'bg-gray-700' : 'bg-gray-300')
              }`}
              onPress={analyzeWithAI}
              disabled={logs.length === 0 || analyzing}
            >
              {analyzing ? (
                <>
                  <ActivityIndicator size="small" color="#ffffff" />
                  <Text className="text-white font-medium ml-2">Analyzing...</Text>
                </>
              ) : (
                <>
                  <Brain size={20} color="#ffffff" />
                  <Text className="text-white font-medium ml-2">Analyze with AI</Text>
                </>
              )}
            </TouchableOpacity>
            
            {/* Logs List */}
            {logs.length > 0 ? (
              <View className="space-y-2">
                {logs.slice(-10).reverse().map((log, index) => (
                  <View 
                    key={index} 
                    className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
                  >
                    <View className="flex-row justify-between items-start">
                      <View className="flex-1">
                        <Text className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                          Device: {log.device_id}
                        </Text>
                        <Text className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          Action: {log.action}
                        </Text>
                        <Text className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          IP: {log.ip}
                        </Text>
                      </View>
                      <Text className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {new Date(log.timestamp).toLocaleString()}
                      </Text>
                    </View>
                  </View>
                ))}
                
                {logs.length > 10 && (
                  <Text className={`text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Showing last 10 entries of {logs.length} total
                  </Text>
                )}
              </View>
            ) : (
              <View className="items-center py-8">
                <Text className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                  No activity logs found
                </Text>
              </View>
            )}
          </View>
        )}
        
        {/* AI Analysis Results */}
        {activeTab === 'analysis' && (
          <View>
            <Text className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              AI Security Analysis
            </Text>
            
            {analysis ? (
              <View>
                {/* Summary */}
                {analysis.summary && (
                  <View className={`mb-4 p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <Text className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                      Summary
                    </Text>
                    <Text className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                      {analysis.summary}
                    </Text>
                  </View>
                )}
                
                {/* Alerts */}
                {analysis.alerts && analysis.alerts.length > 0 && (
                  <View className="mb-4">
                    <Text className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                      Security Alerts
                    </Text>
                    {analysis.alerts.map((alert: any, index: number) => {
                      const Icon = alert.level === 'High' 
                        ? AlertTriangle 
                        : alert.level === 'Medium' 
                          ? AlertTriangle 
                          : Info;
                      
                      return (
                        <View 
                          key={index} 
                          className={`mb-3 p-3 rounded-lg border ${
                            alert.level === 'High' 
                              ? (isDarkMode ? 'border-red-800 bg-red-900/20' : 'border-red-200 bg-red-50') 
                              : alert.level === 'Medium' 
                                ? (isDarkMode ? 'border-amber-800 bg-amber-900/20' : 'border-amber-200 bg-amber-50')
                                : (isDarkMode ? 'border-blue-800 bg-blue-900/20' : 'border-blue-200 bg-blue-50')
                          }`}
                        >
                          <View className="flex-row items-center mb-2">
                            <Icon 
                              size={18} 
                              color={getSeverityColor(alert.level, isDarkMode)} 
                            />
                            <Text 
                              className={`ml-2 font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'}`}
                            >
                              {alert.title}
                            </Text>
                            <View 
                              className={`ml-auto px-2 py-1 rounded ${
                                alert.level === 'High' 
                                  ? (isDarkMode ? 'bg-red-900' : 'bg-red-100') 
                                  : alert.level === 'Medium' 
                                    ? (isDarkMode ? 'bg-amber-900' : 'bg-amber-100')
                                    : (isDarkMode ? 'bg-blue-900' : 'bg-blue-100')
                              }`}
                            >
                              <Text 
                                className={`text-xs font-medium ${
                                  alert.level === 'High' 
                                    ? (isDarkMode ? 'text-red-300' : 'text-red-700') 
                                    : alert.level === 'Medium' 
                                      ? (isDarkMode ? 'text-amber-300' : 'text-amber-700')
                                      : (isDarkMode ? 'text-blue-300' : 'text-blue-700')
                                }`}
                              >
                                {alert.level}
                              </Text>
                            </View>
                          </View>
                          
                          <Text className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {alert.description}
                          </Text>
                          
                          {alert.device_id && (
                            <Text className={`mt-1 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              Device: {alert.device_id}
                            </Text>
                          )}
                          
                          {alert.timestamp && (
                            <Text className={`mt-1 text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {new Date(alert.timestamp).toLocaleString()}
                            </Text>
                          )}
                        </View>
                      );
                    })}
                  </View>
                )}
                
                {/* Recommendations */}
                {analysis.recommendations && analysis.recommendations.length > 0 && (
                  <View>
                    <Text className={`font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                      Recommendations
                    </Text>
                    {analysis.recommendations.map((rec: string, index: number) => (
                      <View 
                        key={index} 
                        className={`mb-2 p-3 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
                      >
                        <Text className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          • {rec}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ) : (
              <View className="items-center py-8">
                <Brain size={48} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Text className={`mt-4 text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  No analysis available yet.{'\n'}
                  Go to Activity Logs and click "Analyze with AI" to get started.
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
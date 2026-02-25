import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Audio } from 'expo-av';
import api from '../services/api';
import { COLORS } from '../constants/config';

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(new Date().getTime().toString());
  const [playingMessageId, setPlayingMessageId] = useState(null);
  const flatListRef = useRef(null);
  const soundRef = useRef(null);

  useEffect(() => {
    loadChatHistory();
    setupAudio();

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const setupAudio = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
      });
    } catch (error) {
      console.error('Error setting up audio:', error);
    }
  };

  const loadChatHistory = async () => {
    try {
      const response = await api.getChatHistory(sessionId);
      if (response.success && response.chats.length > 0) {
        const chatMessages = response.chats[0].messages;
        setMessages(chatMessages);
      } else {
        // Add welcome message
        setMessages([
          {
            role: 'assistant',
            content: 'Namaste! 🙏 I am your AI astrologer. Ask me anything about your life, career, marriage, health, or any other concerns. I will provide insights based on your birth chart.',
            timestamp: new Date(),
          },
        ]);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
    }
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      const response = await api.sendMessage(inputText.trim(), sessionId);

      if (response.success) {
        const aiMessage = {
          role: 'assistant',
          content: response.response.text,
          voiceData: response.response.voiceData,
          timestamp: new Date(response.response.timestamp),
          id: new Date().getTime().toString(),
        };

        setMessages((prev) => [...prev, aiMessage]);

        // Auto-play voice if available
        if (aiMessage.voiceData) {
          setTimeout(() => {
            playVoice(aiMessage.voiceData, aiMessage.id);
          }, 500);
        }
      } else {
        Alert.alert('Error', 'Failed to get response. Please try again.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      Alert.alert('Error', 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const playVoice = async (voiceData, messageId) => {
    try {
      // Stop any currently playing sound
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }

      setPlayingMessageId(messageId);

      // Convert base64 to audio
      const { sound } = await Audio.Sound.createAsync(
        {
          uri: `data:audio/mpeg;base64,${voiceData}`,
        },
        { shouldPlay: true }
      );

      soundRef.current = sound;

      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setPlayingMessageId(null);
          sound.unloadAsync();
        }
      });

      await sound.playAsync();
    } catch (error) {
      console.error('Error playing voice:', error);
      setPlayingMessageId(null);
      Alert.alert('Error', 'Unable to play voice response');
    }
  };

  const stopVoice = async () => {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
      setPlayingMessageId(null);
    }
  };

  const renderMessage = ({ item, index }) => {
    const isUser = item.role === 'user';
    const isPlaying = playingMessageId === item.id;

    return (
      <View
        style={[
          styles.messageContainer,
          isUser ? styles.userMessageContainer : styles.aiMessageContainer,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.aiBubble,
          ]}
        >
          <Text style={[styles.messageText, isUser && styles.userMessageText]}>
            {item.content}
          </Text>
          
          {!isUser && item.voiceData && (
            <TouchableOpacity
              style={styles.voiceButton}
              onPress={() => isPlaying ? stopVoice() : playVoice(item.voiceData, item.id)}
            >
              <Text style={styles.voiceButtonText}>
                {isPlaying ? '⏸️ Stop' : '🔊 Play Voice'}
              </Text>
            </TouchableOpacity>
          )}
          
          <Text style={[styles.timestamp, isUser && styles.userTimestamp]}>
            {new Date(item.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>
      </View>
    );
  };

  const renderLoadingIndicator = () => {
    if (!loading) return null;

    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingBubble}>
          <ActivityIndicator size="small" color={COLORS.primary} />
          <Text style={styles.loadingText}>Consulting the stars...</Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderMessage}
        contentContainerStyle={styles.messagesContainer}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={renderLoadingIndicator}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask about your future..."
          placeholderTextColor={COLORS.gray}
          value={inputText}
          onChangeText={setInputText}
          multiline
          maxLength={500}
          editable={!loading}
        />
        <TouchableOpacity
          style={[styles.sendButton, loading && styles.disabledButton]}
          onPress={sendMessage}
          disabled={loading || !inputText.trim()}
        >
          <Text style={styles.sendButtonText}>
            {loading ? '⏳' : '📤'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  messagesContainer: {
    padding: 15,
    paddingBottom: 10,
  },
  messageContainer: {
    marginBottom: 15,
    maxWidth: '80%',
  },
  userMessageContainer: {
    alignSelf: 'flex-end',
  },
  aiMessageContainer: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    padding: 12,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 5,
  },
  aiBubble: {
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 15,
    color: COLORS.black,
    lineHeight: 22,
  },
  userMessageText: {
    color: COLORS.white,
  },
  timestamp: {
    fontSize: 11,
    color: COLORS.gray,
    marginTop: 5,
  },
  userTimestamp: {
    color: COLORS.white,
    opacity: 0.8,
  },
  voiceButton: {
    marginTop: 10,
    backgroundColor: COLORS.primary,
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  voiceButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  loadingContainer: {
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
  loadingBubble: {
    backgroundColor: COLORS.white,
    padding: 12,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  loadingText: {
    marginLeft: 10,
    fontSize: 14,
    color: COLORS.gray,
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
    marginRight: 10,
    color: COLORS.black,
  },
  sendButton: {
    backgroundColor: COLORS.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: COLORS.gray,
  },
  sendButtonText: {
    fontSize: 20,
  },
});


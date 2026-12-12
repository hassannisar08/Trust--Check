
import React, { useEffect, useRef, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type ListRenderItem,
} from 'react-native';

import { Send, ShieldCheck } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  askSecurityAdvisor,
  type AdvisorTurn,
} from '../../firebase/aiAdvisor';

import {
  COLORS,
  CONTENT_MAX_WIDTH,
  PAGE_GUTTER,
} from '../../theme';

type ChatMessage = {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
};

const suggestions = [
  'How can I spot a phishing email?',
  'What should I do after clicking a suspicious link?',
];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Hi! I can help with account safety, phishing, passwords, and other defensive security questions.',
    },
  ]);

  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const listRef = useRef<FlatList<ChatMessage>>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages, isSending]);

  const sendMessage = async (text = draft) => {
    const question = text.trim();

    if (!question || isSending) {
      return;
    }

    const previousTurns: AdvisorTurn[] = messages
      .filter(message => message.id !== 'welcome')
      .slice(-20)
      .map(message => ({
        role: message.sender === 'user' ? 'user' : 'model',
        text: message.text,
      }));

    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      sender: 'user',
      text: question,
    };

    setMessages(current => [...current, userMessage]);
    setDraft('');
    setErrorMessage('');
    setIsSending(true);

    try {
      const reply = await askSecurityAdvisor(
        question,
        previousTurns,
      );

      setMessages(current => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          sender: 'assistant',
          text: reply,
        },
      ]);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to contact the AI assistant. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  const renderMessage: ListRenderItem<ChatMessage> = ({ item }) => {
    const isUser = item.sender === 'user';

    return (
      <View
        style={[
          styles.messageRow,
          isUser
            ? styles.userMessageRow
            : styles.assistantMessageRow,
        ]}
      >
        {!isUser && (
          <View style={styles.avatar}>
            <ShieldCheck color={COLORS.success} size={17} />
          </View>
        )}

        <View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.assistantBubble,
          ]}
        >
          <Text style={styles.messageText}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
    >
      {/* Intro */}

      <View style={styles.intro}>
        <Text style={styles.introTitle}>
          Your defensive security assistant
        </Text>

        <Text style={styles.introDescription}>
          Chat is sent securely to Gemini and is not saved
          to your scan history. Don’t share passwords or
          other sensitive information.
        </Text>
      </View>

      {/* Main Chat Area */}

      <View style={styles.chatArea}>

        {/* Messages */}

        <FlatList
          ref={listRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          onContentSizeChange={() =>
            listRef.current?.scrollToEnd({ animated: true })
          }
          ListFooterComponent={
            isSending ? (
              <View
                style={[
                  styles.messageRow,
                  styles.assistantMessageRow,
                ]}
              >
                <View style={styles.avatar}>
                  <ShieldCheck
                    color={COLORS.success}
                    size={17}
                  />
                </View>

                <View
                  style={[
                    styles.messageBubble,
                    styles.assistantBubble,
                  ]}
                >
                  <ActivityIndicator color={COLORS.primary} />
                </View>
              </View>
            ) : undefined
          }
        />

        {/* Suggestions */}

        {messages.length === 1 && (
          <View style={styles.suggestions}>
            {suggestions.map(suggestion => (
              <TouchableOpacity
                key={suggestion}
                style={styles.suggestion}
                onPress={() => sendMessage(suggestion)}
                disabled={isSending}
                activeOpacity={0.8}
              >
                <Text style={styles.suggestionText}>
                  {suggestion}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Error */}

        {errorMessage !== '' && (
          <Text
            accessibilityRole="alert"
            style={styles.error}
          >
            {errorMessage}
          </Text>
        )}

        {/* Centered Message Composer */}

        <View
          style={[
            styles.composerWrapper,
            {
              paddingBottom: Math.max(insets.bottom, 8),
            },
          ]}
        >
          <View style={styles.composer}>

            <TextInput
              style={styles.input}
              value={draft}
              onChangeText={setDraft}
              placeholder="Ask a security question..."
              placeholderTextColor={COLORS.textSecondary}
              multiline
              scrollEnabled
              maxLength={2000}
              editable={!isSending}
              returnKeyType="default"
              blurOnSubmit={false}
              textAlignVertical="center"
              accessibilityLabel="Message for the AI Security Advisor"
            />

            <TouchableOpacity
              style={[
                styles.sendButton,
                (!draft.trim() || isSending) &&
                  styles.disabledButton,
              ]}
              onPress={() => sendMessage()}
              disabled={!draft.trim() || isSending}
              accessibilityLabel="Send message"
              activeOpacity={0.8}
            >
              <Send color="#FFFFFF" size={19} />
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  intro: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PAGE_GUTTER,
    paddingTop: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  introTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },

  introDescription: {
    color: COLORS.textSecondary,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 5,
  },

  chatArea: {
    flex: 1,
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    justifyContent: 'center',
  },

  messageList: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: PAGE_GUTTER,
    paddingTop: 15,
    paddingBottom: 10,
  },

  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 10,
  },

  assistantMessageRow: {
    justifyContent: 'flex-start',
  },

  userMessageRow: {
    justifyContent: 'flex-end',
  },

  avatar: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  messageBubble: {
    maxWidth: '82%',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },

  assistantBubble: {
    backgroundColor: COLORS.surface,
    borderBottomLeftRadius: 5,
  },

  userBubble: {
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 5,
  },

  messageText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },

  suggestions: {
    paddingHorizontal: PAGE_GUTTER,
    paddingBottom: 20,
  },

  suggestion: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    marginBottom: 5,
  },

  suggestionText: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },

  error: {
    color: COLORS.danger,
    fontSize: 12,
    paddingHorizontal: PAGE_GUTTER,
    paddingBottom: 8,
  },

  composerWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: PAGE_GUTTER,
    paddingTop: 8,
  },

  composer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 7,
    marginBottom: 120,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 90,
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    marginRight: 8,
    textAlignVertical: 'center',
  },

  sendButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
  },

  disabledButton: {
    opacity: 0.45,
  },

});

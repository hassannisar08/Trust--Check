
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  Globe,
  LockKeyhole,
  MessageSquareWarning,
  Mail,
  ChevronRight,
  LucideIcon,
} from 'lucide-react-native';

import { COLORS } from '../theme';

type ToolCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  onPress: () => void;
};

export default function ToolCard({
  title,
  description,
  icon: Icon,
  color,
  onPress,
}: ToolCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={[styles.iconBox, { backgroundColor: `${color}20` }]}>
        <Icon size={25} color={color} />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <ChevronRight size={21} color={COLORS.textSecondary} />
    </TouchableOpacity>
  );
}

export const TOOL_ICONS = {
  url: Globe,
  password: LockKeyhole,
  sms: MessageSquareWarning,
  email: Mail,
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 14,
    marginRight: 8,
  },
  title: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
    flexShrink: 1,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
    flexShrink: 1,
  },
});

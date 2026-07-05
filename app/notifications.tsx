import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function NotificationsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const notifications = [
    { id: '1', title: 'Ticket Booked!', message: 'Your trip to Abuja is confirmed for tomorrow.', time: '2 mins ago', icon: 'ticket' },
    { id: '2', title: 'Payment Successful', message: 'You have successfully paid $52.50.', time: '1 hour ago', icon: 'card' },
    { id: '3', title: 'Bus Delayed', message: 'Bus GB-123 is delayed by 15 minutes due to traffic.', time: '3 hours ago', icon: 'alert-circle' },
    { id: '4', title: 'Welcome to GoBus', message: 'Thanks for choosing GoBus. Enjoy your rides!', time: '1 day ago', icon: 'happy' },
  ];

  const renderNotification = ({ item }: { item: typeof notifications[0] }) => (
    <TouchableOpacity style={[styles.notificationCard, { borderBottomColor: colors.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: 'rgba(255,141,33,0.1)' }]}>
        <Ionicons name={item.icon as any} size={24} color={colors.primary} />
      </View>
      <View style={{ flex: 1, marginLeft: 15 }}>
        <View style={styles.notifHeader}>
          <Text style={[styles.notifTitle, { color: colors.text }]}>{item.title}</Text>
          <Text style={[styles.notifTime, { color: colors.icon }]}>{item.time}</Text>
        </View>
        <Text style={[styles.notifMessage, { color: colors.icon }]}>{item.message}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
        <TouchableOpacity>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>Clear all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  listContent: {
    paddingHorizontal: 20,
  },
  notificationCard: {
    flexDirection: 'row',
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  notifTime: {
    fontSize: 12,
  },
  notifMessage: {
    fontSize: 14,
    marginTop: 4,
    lineHeight: 20,
  },
});

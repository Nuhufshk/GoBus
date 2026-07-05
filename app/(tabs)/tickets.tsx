import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

export default function TicketsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const tickets = [
    { id: '1', route: 'Lagos → Abuja', date: '25 Oct 2024', time: '08:00 AM', status: 'Upcoming', price: '$25', code: 'GB-12345' },
    { id: '2', route: 'Ibadan → Kano', date: '20 Oct 2024', time: '10:30 AM', status: 'Completed', price: '$20', code: 'GB-98765' },
  ];

  const renderTicket = ({ item }: { item: typeof tickets[0] }) => (
    <View style={[styles.ticketCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.ticketHeader}>
        <View>
          <Text style={[styles.routeText, { color: colors.text }]}>{item.route}</Text>
          <Text style={[styles.codeText, { color: colors.icon }]}>Ticket ID: {item.code}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'Upcoming' ? 'rgba(255,141,33,0.1)' : 'rgba(34,197,94,0.1)' }]}>
          <Text style={[styles.statusText, { color: item.status === 'Upcoming' ? colors.primary : '#22C55E' }]}>{item.status}</Text>
        </View>
      </View>

      <View style={[styles.dottedLine, { borderBottomColor: colors.border }]} />

      <View style={styles.ticketDetails}>
        <View style={styles.detailItem}>
          <Text style={[styles.label, { color: colors.icon }]}>Date</Text>
          <Text style={[styles.value, { color: colors.text }]}>{item.date}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={[styles.label, { color: colors.icon }]}>Time</Text>
          <Text style={[styles.value, { color: colors.text }]}>{item.time}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={[styles.label, { color: colors.icon }]}>Price</Text>
          <Text style={[styles.value, { color: colors.text }]}>{item.price}</Text>
        </View>
      </View>

      <TouchableOpacity style={[styles.viewBtn, { backgroundColor: colors.primary }]}>
        <Text style={styles.viewBtnText}>View Ticket</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>My Tickets</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity style={[styles.tab, { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}>
          <Text style={[styles.tabText, { color: colors.primary }]}>Upcoming</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={[styles.tabText, { color: colors.icon }]}>Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tab}>
          <Text style={[styles.tabText, { color: colors.icon }]}>Cancelled</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tickets}
        renderItem={renderTicket}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="ticket-outline" size={80} color={colors.border} />
            <Text style={[styles.emptyText, { color: colors.icon }]}>No tickets found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  tab: {
    paddingVertical: 12,
    marginRight: 25,
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
  },
  ticketCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    marginBottom: 16,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  routeText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  codeText: {
    fontSize: 14,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  dottedLine: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    height: 1,
    marginVertical: 15,
  },
  ticketDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailItem: {
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
  },
  viewBtn: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    marginTop: 20,
  },
});

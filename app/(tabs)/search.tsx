import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SearchScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const buses = [
    { id: '1', name: 'GIG Motors', time: '08:00 AM', price: '$25', seats: '12 left', rating: '4.8', type: 'Executive' },
    { id: '2', name: 'ABC Transport', time: '10:30 AM', price: '$20', seats: '5 left', rating: '4.5', type: 'Standard' },
    { id: '3', name: 'Young Shall Grow', time: '01:00 PM', price: '$18', seats: '20 left', rating: '4.2', type: 'Classic' },
    { id: '4', name: 'Chisco Transport', time: '04:00 PM', price: '$22', seats: '8 left', rating: '4.6', type: 'Executive' },
  ];

  const renderBusCard = ({ item }: { item: typeof buses[0] }) => (
    <TouchableOpacity 
      style={[styles.busCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={() => router.push('/bus-details')}
    >
      <View style={styles.cardHeader}>
        <View style={styles.busInfo}>
          <Text style={[styles.busName, { color: colors.text }]}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={[styles.ratingText, { color: colors.icon }]}>{item.rating}</Text>
          </View>
        </View>
        <Text style={[styles.priceText, { color: colors.primary }]}>{item.price}</Text>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={16} color={colors.icon} />
          <Text style={[styles.infoText, { color: colors.icon }]}>{item.time}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="bus-outline" size={16} color={colors.icon} />
          <Text style={[styles.infoText, { color: colors.icon }]}>{item.type}</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="people-outline" size={16} color={colors.icon} />
          <Text style={[styles.infoText, { color: colors.icon }]}>{item.seats}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.bookBtn, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/ticket-summary')}
      >
        <Text style={styles.bookBtnText}>Select Seat</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Find your bus</Text>
        <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.icon} />
          <TextInput 
            placeholder="Search bus, route..." 
            placeholderTextColor={colors.icon}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>
      </View>

      <View style={styles.filterRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['All', 'Executive', 'Standard', 'Morning', 'Afternoon', 'Evening'].map((filter) => (
            <TouchableOpacity 
              key={filter} 
              style={[
                styles.filterChip, 
                { borderColor: colors.border },
                filter === 'All' && { backgroundColor: colors.primary, borderColor: colors.primary }
              ]}
            >
              <Text style={[
                styles.filterText, 
                { color: colors.icon },
                filter === 'All' && { color: '#FFF' }
              ]}>{filter}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={buses}
        renderItem={renderBusCard}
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
    padding: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  filterRow: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
  },
  filterText: {
    fontWeight: '600',
  },
  listContent: {
    padding: 20,
    paddingTop: 0,
  },
  busCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  busInfo: {
    flex: 1,
  },
  busName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 14,
    marginLeft: 4,
  },
  priceText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    marginLeft: 6,
  },
  bookBtn: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

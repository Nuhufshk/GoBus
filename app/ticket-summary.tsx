import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function TicketSummaryScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Booking Summary</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.busHeader}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=100' }} 
              style={styles.busIcon} 
            />
            <View style={{ marginLeft: 15 }}>
              <Text style={[styles.busName, { color: colors.text }]}>GIG Motors Executive</Text>
              <Text style={[styles.routeText, { color: colors.icon }]}>Lagos to Abuja</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.detailRow}>
            <View>
              <Text style={[styles.label, { color: colors.icon }]}>Date</Text>
              <Text style={[styles.value, { color: colors.text }]}>25 Oct 2024</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.label, { color: colors.icon }]}>Time</Text>
              <Text style={[styles.value, { color: colors.text }]}>08:00 AM</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View>
              <Text style={[styles.label, { color: colors.icon }]}>Seat</Text>
              <Text style={[styles.value, { color: colors.text }]}>12A, 12B</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.label, { color: colors.icon }]}>Class</Text>
              <Text style={[styles.value, { color: colors.text }]}>Executive</Text>
            </View>
          </View>
        </View>

        <View style={styles.priceContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Details</Text>
          <View style={styles.priceRow}>
            <Text style={{ color: colors.icon }}>Ticket Price (2x)</Text>
            <Text style={{ color: colors.text, fontWeight: '600' }}>$50.00</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={{ color: colors.icon }}>Service Fee</Text>
            <Text style={{ color: colors.text, fontWeight: '600' }}>$2.50</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total Amount</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>$52.50</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text, marginTop: 20 }]}>Select Payment Method</Text>
        {[
          { id: '1', name: 'Credit Card', icon: 'card-outline' },
          { id: '2', name: 'GoBus Wallet', icon: 'wallet-outline' },
          { id: '3', name: 'Apple Pay', icon: 'logo-apple' },
        ].map((method) => (
          <TouchableOpacity key={method.id} style={[styles.paymentBtn, { borderColor: colors.border }]}>
            <View style={styles.paymentIcon}>
              <Ionicons name={method.icon as any} size={24} color={colors.primary} />
            </View>
            <Text style={[styles.paymentName, { color: colors.text }]}>{method.name}</Text>
            <Ionicons name="radio-button-off" size={20} color={colors.icon} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <TouchableOpacity 
          style={[styles.payBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push('/payment-success')}
        >
          <Text style={styles.payBtnText}>Pay Now</Text>
        </TouchableOpacity>
      </View>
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
  scrollContent: {
    padding: 20,
  },
  summaryCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    marginBottom: 25,
  },
  busHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  busIcon: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  busName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  routeText: {
    fontSize: 14,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  priceContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  paymentBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255,141,33,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentName: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  payBtn: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  payBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

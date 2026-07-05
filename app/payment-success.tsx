import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PaymentSuccessScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: 'rgba(34,197,94,0.1)' }]}>
          <Ionicons name="checkmark-circle" size={100} color="#22C55E" />
        </View>
        
        <Text style={[styles.title, { color: colors.text }]}>Payment Successful!</Text>
        <Text style={[styles.subtitle, { color: colors.icon }]}>
          Your ticket has been booked successfully. You can find your ticket in the 'Tickets' tab.
        </Text>

        <View style={[styles.summaryBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.summaryRow}>
            <Text style={{ color: colors.icon }}>Transaction ID</Text>
            <Text style={{ color: colors.text, fontWeight: 'bold' }}>#GB-998877</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={{ color: colors.icon }}>Amount Paid</Text>
            <Text style={{ color: colors.text, fontWeight: 'bold' }}>$52.50</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={{ color: colors.icon }}>Payment Method</Text>
            <Text style={{ color: colors.text, fontWeight: 'bold' }}>Credit Card</Text>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.replace('/(tabs)/tickets')}
        >
          <Text style={styles.primaryBtnText}>View Ticket</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.secondaryBtn}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={[styles.secondaryBtnText, { color: colors.primary }]}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  summaryBox: {
    width: '100%',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  footer: {
    padding: 20,
    paddingBottom: 40,
  },
  primaryBtn: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  primaryBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryBtn: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

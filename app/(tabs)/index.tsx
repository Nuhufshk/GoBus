import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  const recentSearches = [
    { id: '1', from: 'Lagos', to: 'Abuja', date: '25 Oct 2024' },
    { id: '2', from: 'Ibadan', to: 'Kano', date: '28 Oct 2024' },
  ];

  const popularRoutes = [
    { id: '1', from: 'Lagos', to: 'Accra', price: '$45', image: 'https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?w=400' },
    { id: '2', from: 'Abuja', to: 'Enugu', price: '$30', image: 'https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?w=400' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={[styles.header, { backgroundColor: colors.primary }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>Where do you</Text>
              <Text style={styles.headerTitleBold}>want to go?</Text>
            </View>
            <TouchableOpacity style={styles.notificationBtn} onPress={() => router.push('/notifications')}>
              <Ionicons name="notifications-outline" size={24} color="#FFF" />
              <View style={styles.badge} />
            </TouchableOpacity>
          </View>

          <View style={styles.searchCard}>
            <View style={styles.inputRow}>
              <Ionicons name="radio-button-on" size={20} color={colors.primary} />
              <TextInput 
                placeholder="From where?" 
                placeholderTextColor={colors.icon}
                style={styles.input}
              />
            </View>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <View style={styles.inputRow}>
              <Ionicons name="location" size={20} color={colors.icon} />
              <TextInput 
                placeholder="Where to?" 
                placeholderTextColor={colors.icon}
                style={styles.input}
              />
            </View>
            
            <TouchableOpacity style={styles.swapBtn}>
              <Ionicons name="swap-vertical" size={20} color="#FFF" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.searchBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/search-results')}
            >
              <Text style={styles.searchBtnText}>Search Bus</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Search */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Search</Text>
            <TouchableOpacity>
              <Text style={{ color: colors.primary }}>See all</Text>
            </TouchableOpacity>
          </View>
          {recentSearches.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.recentCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.recentIcon}>
                <Ionicons name="time-outline" size={20} color={colors.icon} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.recentText, { color: colors.text }]}>{item.from} → {item.to}</Text>
                <Text style={[styles.recentDate, { color: colors.icon }]}>{item.date}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.icon} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Popular Routes */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Routes</Text>
            <TouchableOpacity>
              <Text style={{ color: colors.primary }}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingRight: 20 }}>
            {popularRoutes.map((route) => (
              <TouchableOpacity key={route.id} style={styles.routeCard}>
                <Image source={{ uri: route.image }} style={styles.routeImage} />
                <View style={styles.routeOverlay}>
                  <Text style={styles.routeText}>{route.from} to {route.to}</Text>
                  <Text style={styles.routePrice}>Starting from {route.price}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 24,
    color: '#FFF',
    opacity: 0.9,
  },
  headerTitleBold: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFF',
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4B4B',
    borderWidth: 1,
    borderColor: '#FF8D21',
  },
  searchCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#1E293B',
  },
  divider: {
    height: 1,
    marginVertical: 5,
  },
  swapBtn: {
    position: 'absolute',
    right: 20,
    top: 55,
    backgroundColor: '#FF8D21',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFF',
  },
  searchBtn: {
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  searchBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  section: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  recentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,141,33,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recentText: {
    fontSize: 16,
    fontWeight: '600',
  },
  recentDate: {
    fontSize: 14,
    marginTop: 2,
  },
  routeCard: {
    width: width * 0.7,
    height: 180,
    marginRight: 15,
    borderRadius: 20,
    overflow: 'hidden',
  },
  routeImage: {
    width: '100%',
    height: '100%',
  },
  routeOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  routeText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  routePrice: {
    color: '#FF8D21',
    fontSize: 14,
    marginTop: 4,
    fontWeight: '600',
  },
});

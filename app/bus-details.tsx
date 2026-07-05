import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function BusDetailsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Bus Details</Text>
          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-social-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800' }} 
          style={styles.busImage} 
        />

        <View style={styles.content}>
          <View style={styles.busInfoHeader}>
            <View>
              <Text style={[styles.busName, { color: colors.text }]}>GIG Motors Executive</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={[styles.ratingText, { color: colors.icon }]}>4.8 (120 reviews)</Text>
              </View>
            </View>
            <Text style={[styles.priceText, { color: colors.primary }]}>$25.00</Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Amenities</Text>
          <View style={styles.amenitiesContainer}>
            {[
              { icon: 'wifi', label: 'Free Wifi' },
              { icon: 'snow', label: 'AC' },
              { icon: 'flash', label: 'USB Port' },
              { icon: 'cafe', label: 'Snacks' },
            ].map((item, index) => (
              <View key={index} style={[styles.amenityItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Ionicons name={item.icon as any} size={20} color={colors.primary} />
                <Text style={[styles.amenityLabel, { color: colors.text }]}>{item.label}</Text>
              </View>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Route Schedule</Text>
          <View style={styles.scheduleContainer}>
            <View style={styles.scheduleItem}>
              <View style={styles.timeColumn}>
                <Text style={[styles.timeText, { color: colors.text }]}>08:00 AM</Text>
                <Text style={[styles.dateText, { color: colors.icon }]}>25 Oct</Text>
              </View>
              <View style={styles.lineColumn}>
                <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                <View style={[styles.line, { backgroundColor: colors.border }]} />
              </View>
              <View style={styles.locationColumn}>
                <Text style={[styles.locationText, { color: colors.text }]}>Lagos Terminal</Text>
                <Text style={[styles.subLocation, { color: colors.icon }]}>Jibowu Bus Station</Text>
              </View>
            </View>

            <View style={styles.scheduleItem}>
              <View style={styles.timeColumn}>
                <Text style={[styles.timeText, { color: colors.text }]}>04:00 PM</Text>
                <Text style={[styles.dateText, { color: colors.icon }]}>25 Oct</Text>
              </View>
              <View style={styles.lineColumn}>
                <View style={[styles.dot, { backgroundColor: colors.icon }]} />
              </View>
              <View style={styles.locationColumn}>
                <Text style={[styles.locationText, { color: colors.text }]}>Abuja Central</Text>
                <Text style={[styles.subLocation, { color: colors.icon }]}>Utako Terminal</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <TouchableOpacity 
          style={[styles.bookBtn, { backgroundColor: colors.primary }]}
          onPress={() => router.push('/ticket-summary')}
        >
          <Text style={styles.bookBtnText}>Continue to Booking</Text>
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
  busImage: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 20,
  },
  busInfoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  busName: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  ratingText: {
    fontSize: 14,
    marginLeft: 5,
  },
  priceText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 30,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  amenityLabel: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  scheduleContainer: {
    marginBottom: 20,
  },
  scheduleItem: {
    flexDirection: 'row',
    height: 80,
  },
  timeColumn: {
    width: 80,
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dateText: {
    fontSize: 13,
    marginTop: 4,
  },
  lineColumn: {
    alignItems: 'center',
    width: 30,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 5,
  },
  line: {
    flex: 1,
    width: 2,
    marginVertical: 5,
  },
  locationColumn: {
    flex: 1,
    marginLeft: 10,
  },
  locationText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  subLocation: {
    fontSize: 13,
    marginTop: 4,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  bookBtn: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

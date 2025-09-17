import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import SearchBar from '../../components/SearchBar';
import CategoryButton from '../../components/CategoryButton';
import ServiceCard from '../../components/ServiceCard';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const GRID_SPACING = SCREEN_WIDTH * 0.03; // 3% of screen width
const CATEGORY_BUTTON_SIZE = (SCREEN_WIDTH - (GRID_SPACING * 7)) / 6; // 适配6个按钮
const SERVICE_CARD_SIZE = (SCREEN_WIDTH - (GRID_SPACING * 4)) / 3; // 适配3个卡片

const Home = () => {
  const categories = [
    { id: 1, icon: '🔧', label: 'Repair' },
    { id: 2, icon: '🔌', label: 'Install' },
    { id: 3, icon: '🧹', label: 'Cleaning' },
    { id: 4, icon: '🏠', label: 'Indoors' },
    { id: 5, icon: '🌲', label: 'Outdoors' },
    { id: 6, icon: '🌡️', label: 'Seasonal' },
  ];

  const popularServices = [
    { id: 1, title: 'Handyman Services', image: 'https://example.com/handyman.jpg' },
    { id: 2, title: 'Electrical Services', image: 'https://example.com/electrical.jpg' },
    { id: 3, title: 'View More Services', image: '', isViewMore: true },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerButtonText}>👤 Log in</Text>
        </TouchableOpacity>
        <Text style={styles.logo}>jiffy</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Text style={styles.headerButtonText}>Help ❔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchBarContainer}>
          <SearchBar />
        </View>

        {/* Banner Section */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Need a window{'\n'}cleaning?</Text>
            <TouchableOpacity style={styles.bookButton}>
              <Text style={styles.bookButtonText}>Book now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.categoriesContainer}>
          {categories.map((category) => (
            <CategoryButton
              key={category.id}
              icon={category.icon}
              label={category.label}
              size={CATEGORY_BUTTON_SIZE}
            />
          ))}
        </View>

        {/* Popular Services Section */}
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Popular Services</Text>
          <View style={styles.servicesGrid}>
            {popularServices.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                image={service.image}
                isViewMore={service.isViewMore}
                size={SERVICE_CARD_SIZE}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>📋</Text>
          <Text style={styles.navText}>My Jobs</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🔍</Text>
          <Text style={styles.navText}>Find a Service</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>💬</Text>
          <Text style={styles.navText}>Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: GRID_SPACING * 2,
    paddingVertical: GRID_SPACING,
    backgroundColor: '#1e2c3d',
  },
  headerButton: {
    padding: GRID_SPACING,
  },
  headerButtonText: {
    color: '#ffffff',
    fontSize: 16,
  },
  logo: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
  },
  searchBarContainer: {
    padding: GRID_SPACING * 2,
  },
  bannerContainer: {
    margin: GRID_SPACING * 2,
    borderRadius: 12,
    height: SCREEN_HEIGHT * 0.25,
    backgroundColor: '#f0f4f8',
    overflow: 'hidden',
  },
  bannerContent: {
    position: 'absolute',
    right: GRID_SPACING * 2,
    top: GRID_SPACING * 2,
    alignItems: 'flex-end',
  },
  bannerTitle: {
    fontSize: SCREEN_WIDTH * 0.06,
    fontWeight: 'bold',
    marginBottom: GRID_SPACING,
    textAlign: 'right',
  },
  bookButton: {
    backgroundColor: '#fff',
    paddingVertical: GRID_SPACING,
    paddingHorizontal: GRID_SPACING * 2,
    borderRadius: 20,
  },
  bookButtonText: {
    color: '#000',
    fontWeight: '600',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: GRID_SPACING * 2,
  },
  servicesSection: {
    padding: GRID_SPACING * 2,
  },
  sectionTitle: {
    fontSize: SCREEN_WIDTH * 0.05,
    fontWeight: 'bold',
    marginBottom: GRID_SPACING * 2,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: GRID_SPACING,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  navItem: {
    alignItems: 'center',
    width: SCREEN_WIDTH / 5,
  },
  navIcon: {
    fontSize: 24,
    marginBottom: GRID_SPACING / 2,
  },
  navText: {
    fontSize: 12,
  },
});

export default Home;

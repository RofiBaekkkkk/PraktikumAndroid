import { FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfilAplikasi() {
  const informasi = [
    {
      icon: 'mobile-alt',
      label: 'Nama Aplikasi',
      value: 'Praktikum React Native',
    },
    {
      icon: 'code',
      label: 'Framework Mobile',
      value: 'React Native dengan Expo',
    },
    {
      icon: 'server',
      label: 'Backend',
      value: 'Laravel REST API',
    },
    {
      icon: 'database',
      label: 'Database',
      value: 'MySQL',
    },
    {
      icon: 'shield-alt',
      label: 'Autentikasi',
      value: 'Laravel Sanctum',
    },
  ] as const;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <FontAwesome5
              name="arrow-left"
              size={17}
              color="#153B5B"
            />
          </Pressable>

          <View>
            <Text style={styles.headerTitle}>
              Profil Aplikasi
            </Text>
            <Text style={styles.headerSubtitle}>
              Informasi mengenai aplikasi
            </Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.profileCard}>
            <View style={styles.logo}>
              <FontAwesome5
                name="graduation-cap"
                size={38}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.appName}>
              Praktikum React Native
            </Text>

            <Text style={styles.appDescription}>
              Aplikasi pembelajaran mobile yang terintegrasi
              dengan REST API Laravel.
            </Text>

            <View style={styles.versionBadge}>
              <Text style={styles.versionText}>
                Versi 1.0.0
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>
            Informasi Aplikasi
          </Text>

          <View style={styles.informationCard}>
            {informasi.map((item, index) => (
              <View
                key={item.label}
                style={[
                  styles.informationItem,
                  index === informasi.length - 1 &&
                    styles.lastItem,
                ]}
              >
                <View style={styles.itemIcon}>
                  <FontAwesome5
                    name={item.icon}
                    size={17}
                    color="#168C91"
                  />
                </View>

                <View style={styles.itemContent}>
                  <Text style={styles.itemLabel}>
                    {item.label}
                  </Text>
                  <Text style={styles.itemValue}>
                    {item.value}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>
            Tujuan Aplikasi
          </Text>

          <View style={styles.descriptionCard}>
            <FontAwesome5
              name="info-circle"
              size={22}
              color="#168C91"
            />

            <Text style={styles.descriptionText}>
              Aplikasi ini dibuat sebagai sarana praktikum
              untuk mempelajari pengembangan aplikasi mobile
              menggunakan React Native dan Expo, serta
              mengintegrasikan aplikasi dengan backend
              Laravel melalui REST API.
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerTitle}>
              APLIKASI PRAKTIKUM REACT NATIVE
            </Text>
            <Text style={styles.footerText}>
              Dikembangkan untuk kebutuhan pembelajaran
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F7FA',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 15,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#DDF3F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#153B5B',
  },

  headerSubtitle: {
    fontSize: 12,
    color: '#718096',
    marginTop: 4,
  },

  scrollContent: {
    paddingBottom: 25,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 23,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5EDF2',
    elevation: 3,
    marginBottom: 25,
  },

  logo: {
    width: 78,
    height: 78,
    borderRadius: 23,
    backgroundColor: '#153B5B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },

  appName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#153B5B',
    textAlign: 'center',
  },

  appDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: '#718096',
    textAlign: 'center',
    marginTop: 9,
  },

  versionBadge: {
    backgroundColor: '#DDF3F1',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 16,
  },

  versionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#168C91',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#153B5B',
    marginBottom: 12,
  },

  informationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E5EDF2',
  },

  informationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EDF1F5',
  },

  lastItem: {
    borderBottomWidth: 0,
  },

  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#DDF3F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  itemContent: {
    flex: 1,
  },

  itemLabel: {
    fontSize: 11,
    color: '#8998A6',
    marginBottom: 4,
  },

  itemValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#153B5B',
  },

  descriptionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E5EDF2',
  },

  descriptionText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 22,
    color: '#526779',
    textAlign: 'justify',
  },

  footer: {
    alignItems: 'center',
    marginTop: 28,
  },

  footerTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#64748B',
    textAlign: 'center',
  },

  footerText: {
    fontSize: 11,
    color: '#A0AEC0',
    marginTop: 6,
  },
});

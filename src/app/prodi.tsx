import { FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Pressable,
    RefreshControl,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GetProdi, Prodi } from '../../api/GetProdi';
import { PesanError } from '../../api/PesanError';

export default function ProdiPage() {
  const [dataProdi, setDataProdi] = useState<Prodi[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadProdi = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError('');

      const response = await GetProdi();

      if (response.data.status) {
        setDataProdi(response.data.data || []);
      } else {
        setError('Data program studi tidak dapat ditampilkan.');
      }
    } catch (err) {
      setError(PesanError(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadProdi();
  }, [loadProdi]);

  const renderItem = ({ item, index }: {
    item: Prodi;
    index: number;
  }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.numberBox}>
          <Text style={styles.numberText}>
            {index + 1}
          </Text>
        </View>

        <View style={styles.codeBadge}>
          <Text style={styles.codeText}>
            {item.kode_prodi}
          </Text>
        </View>
      </View>

      <Text style={styles.prodiName}>
        {item.nama_prodi}
      </Text>

      <Text style={styles.prodiId}>
        ID Program Studi: {item.id}
      </Text>
    </View>
  );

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

          <View style={styles.headerText}>
            <Text style={styles.title}>Data Prodi</Text>
            <Text style={styles.subtitle}>
              Daftar program studi yang tersedia
            </Text>
          </View>

          <Pressable
            style={styles.refreshButton}
            onPress={() => loadProdi(true)}
            disabled={loading || refreshing}
          >
            <FontAwesome5
              name="sync-alt"
              size={17}
              color="#168C91"
            />
          </Pressable>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <FontAwesome5
              name="graduation-cap"
              size={22}
              color="#168C91"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>
              Program Studi
            </Text>
            <Text style={styles.infoDescription}>
              Data ditampilkan langsung dari API Laravel.
            </Text>
          </View>
        </View>

        {loading ? (
          <View style={styles.centerContent}>
            <ActivityIndicator
              size="large"
              color="#168C91"
            />
            <Text style={styles.loadingText}>
              Memuat data program studi...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.centerContent}>
            <FontAwesome5
              name="exclamation-circle"
              size={45}
              color="#DC6262"
            />

            <Text style={styles.errorTitle}>
              Gagal Memuat Data
            </Text>

            <Text style={styles.errorText}>
              {error}
            </Text>

            <Pressable
              style={styles.retryButton}
              onPress={() => loadProdi()}
            >
              <FontAwesome5
                name="redo"
                size={14}
                color="#FFFFFF"
              />
              <Text style={styles.retryText}>
                Coba Lagi
              </Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={dataProdi}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => loadProdi(true)}
                colors={['#168C91']}
                tintColor="#168C91"
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyContent}>
                <FontAwesome5
                  name="folder-open"
                  size={43}
                  color="#A0AEC0"
                />
                <Text style={styles.emptyTitle}>
                  Belum Ada Data
                </Text>
                <Text style={styles.emptyText}>
                  Belum terdapat program studi yang tersedia.
                </Text>
              </View>
            }
          />
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            APLIKASI PRAKTIKUM REACT NATIVE
          </Text>
          <Text style={styles.footerSubtext}>
            Powered by Laravel API
          </Text>
        </View>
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
    marginRight: 12,
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#153B5B',
  },

  subtitle: {
    fontSize: 12,
    color: '#718096',
    marginTop: 4,
  },

  refreshButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E1E9EF',
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5EDF2',
  },

  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#DDF3F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#153B5B',
  },

  infoDescription: {
    fontSize: 12,
    color: '#718096',
    marginTop: 5,
  },

  listContent: {
    paddingBottom: 15,
    flexGrow: 1,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E5EDF2',
    elevation: 2,
    shadowColor: '#153B5B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  numberBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#DDF3F1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  numberText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#168C91',
  },

  codeBadge: {
    backgroundColor: '#EFF4F8',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 8,
  },

  codeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#153B5B',
  },

  prodiName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#153B5B',
  },

  prodiId: {
    fontSize: 12,
    color: '#8998A6',
    marginTop: 7,
  },

  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  loadingText: {
    marginTop: 13,
    fontSize: 13,
    color: '#718096',
  },

  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#153B5B',
    marginTop: 15,
  },

  errorText: {
    fontSize: 13,
    color: '#718096',
    textAlign: 'center',
    marginTop: 8,
  },

  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#153B5B',
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 11,
    marginTop: 20,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  emptyContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#153B5B',
    marginTop: 15,
  },

  emptyText: {
    fontSize: 13,
    color: '#8998A6',
    textAlign: 'center',
    marginTop: 7,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 17,
  },

  footerText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#64748B',
  },

  footerSubtext: {
    fontSize: 11,
    color: '#A0AEC0',
    marginTop: 5,
  },
});

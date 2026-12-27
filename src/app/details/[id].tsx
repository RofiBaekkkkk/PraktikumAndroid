import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

const dataCard = require('../../../assets/dataCard.json');

export default function Detail() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const filteredData = dataCard.posts.find(
    (item: any) => item.id.toString() === id
  );

  if (!filteredData) {
    return (
      <View style={styles.container}>
        <Text>Data tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Detail' }} />

      <Image
        style={styles.image}
        source={{ uri: filteredData.sumberGambar }}
        contentFit="cover"
      />

      <View style={styles.bottom}>
        <Text style={styles.judul}>
          {filteredData.judul}
        </Text>

        <Text style={styles.keterangan}>
          {filteredData.keterangan}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: '60%',
  },
  bottom: {
    padding: 24,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
  },
  judul: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
  },
  keterangan: {
    fontSize: 16,
    marginBottom: 24,
    color: '#555',
  },
});

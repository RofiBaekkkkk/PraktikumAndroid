import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Halaman Tab */}
      <Stack.Screen name="(tabs)" />

      {/* Menu Utama */}
      <Stack.Screen
        name="menu"
        options={{
          headerShown: true,
          headerTitle: 'Menu Utama',
        }}
      />

      {/* Halaman Data Prodi */}
      <Stack.Screen
        name="prodi"
        options={{
          headerShown: false,
        }}
      />

      {/* Halaman Profil Aplikasi */}
      <Stack.Screen
        name="profil-aplikasi"
        options={{
          headerShown: false,
        }}
      />

      {/* Daftar User */}
      <Stack.Screen
        name="user"
        options={{
          headerShown: false,
        }}
      />

      {/* Form Tambah dan Edit User */}
      <Stack.Screen
        name="user-form"
        options={{
          headerShown: true,
          headerTitle: 'Form User',
        }}
      />

      {/* Halaman Detail */}
      <Stack.Screen name="details/[id]" />
    </Stack>
  );
}

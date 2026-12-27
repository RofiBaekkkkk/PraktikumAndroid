import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { AddUser } from "../../api/AddUser";
import { PesanError } from "../../api/PesanError";
import { UpdateUser } from "../../api/UpdateUser";

export default function UserForm() {
    const params = useLocalSearchParams<{
        id?: string;
        nama?: string;
        email?: string;
    }>();

    const id = params.id ? Number(params.id) : null;
    const modeEdit = id !== null && !Number.isNaN(id);

    const [nama, setNama] = useState(params.nama ?? "");
    const [email, setEmail] = useState(params.email ?? "");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSimpan = async () => {
        if (!nama.trim() || !email.trim()) {
            Alert.alert(
                "Validasi",
                "Isi nama dan email"
            );
            return;
        }

        if (!modeEdit && !password.trim()) {
            Alert.alert(
                "Validasi",
                "Password wajib diisi."
            );
            return;
        }

        if (password.trim() && password.length < 8) {
            Alert.alert(
                "Validasi",
                "Password minimal 8 karakter."
            );
            return;
        }

        setLoading(true);

        try {
            if (modeEdit && id !== null) {
                await UpdateUser(
                    id,
                    nama.trim(),
                    email.trim(),
                    password.trim() || undefined
                );

                Alert.alert(
                    "Berhasil",
                    "Data pengguna berhasil diperbarui.",
                    [
                        {
                            text: "OK",
                            onPress: () => router.back(),
                        },
                    ]
                );
            } else {
                await AddUser(
                    nama.trim(),
                    email.trim(),
                    password
                );

                Alert.alert(
                    "Berhasil",
                    "Pengguna baru berhasil ditambahkan.",
                    [
                        {
                            text: "OK",
                            onPress: () => router.back(),
                        },
                    ]
                );
            }
        } catch (error) {
            Alert.alert(
                "Gagal",
                PesanError(error)
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <Text style={styles.title}>
                        {modeEdit ? "Edit Pengguna" : "Tambah Pengguna"}
                    </Text>

                    <Text style={styles.subtitle}>
                        {modeEdit
                            ? "Perbarui informasi pengguna."
                            : "Masukkan informasi pengguna baru."}
                    </Text>
                </View>

                <View style={styles.formCard}>
                    <Text style={styles.label}>Nama Lengkap</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Masukkan nama lengkap"
                        placeholderTextColor="#94A3B8"
                        value={nama}
                        onChangeText={setNama}
                        editable={!loading}
                    />

                    <Text style={styles.label}>Email</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Masukkan alamat email"
                        placeholderTextColor="#94A3B8"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        editable={!loading}
                    />

                    <Text style={styles.label}>
                        Password {modeEdit ? "(Opsional)" : ""}
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder={
                            modeEdit
                                ? "Kosongkan jika tidak ingin mengganti"
                                : "Minimal 8 karakter"
                        }
                        placeholderTextColor="#94A3B8"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        editable={!loading}
                    />

                    {modeEdit && (
                        <Text style={styles.helper}>
                            Password lama tetap digunakan jika kolom ini dikosongkan.
                        </Text>
                    )}

                    <Pressable
                        style={[
                            styles.saveButton,
                            loading && styles.disabledButton,
                        ]}
                        onPress={handleSimpan}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.saveButtonText}>
                                {modeEdit ? "Simpan Perubahan" : "Tambah User"}
                            </Text>
                        )}
                    </Pressable>

                    <Pressable
                        style={styles.cancelButton}
                        onPress={() => router.back()}
                        disabled={loading}
                    >
                        <Text style={styles.cancelButtonText}>
                            Batal
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F7FA",
    },

    scrollContent: {
        flexGrow: 1,
        padding: 22,
        justifyContent: "center",
    },

    header: {
        marginBottom: 22,
    },

    title: {
        fontSize: 25,
        fontWeight: "800",
        color: "#153B5B",
    },

    subtitle: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 7,
    },

    formCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 20,
        elevation: 3,
        shadowColor: "#153B5B",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 7,
    },

    label: {
        fontSize: 14,
        fontWeight: "700",
        color: "#153B5B",
        marginBottom: 8,
        marginTop: 14,
    },

    input: {
        height: 49,
        borderWidth: 1,
        borderColor: "#D7E2EA",
        borderRadius: 10,
        paddingHorizontal: 13,
        fontSize: 14,
        color: "#243047",
        backgroundColor: "#FFFFFF",
    },

    helper: {
        fontSize: 11,
        color: "#64748B",
        marginTop: 8,
        lineHeight: 17,
    },

    saveButton: {
        height: 50,
        backgroundColor: "#168C91",
        borderRadius: 11,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 25,
    },

    disabledButton: {
        opacity: 0.6,
    },

    saveButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700",
    },

    cancelButton: {
        height: 48,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
    },

    cancelButtonText: {
        color: "#64748B",
        fontSize: 14,
        fontWeight: "600",
    },
});

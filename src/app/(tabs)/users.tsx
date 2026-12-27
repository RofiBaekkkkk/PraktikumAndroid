import { FontAwesome5 } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";

import type { User } from "../../../api/api/GetUsers";
import GetUsers from "../../../api/api/GetUsers";
import Card from "../../../components/Card";

export default function Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setError("");
                const result = await GetUsers();
                setUsers(result.data.data);
            } catch (err: unknown) {
                console.log("API Error:", err);
                setError("Gagal mengambil data pengguna.");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerText}>
                    <Text style={styles.greeting}>
                        DATA PENGGUNA
                    </Text>
                    <Text style={styles.title}>
                        Users
                    </Text>
                    <Text style={styles.subtitle}>
                        Informasi pengguna yang diperoleh dari API.
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <FontAwesome5
                        name="users"
                        size={24}
                        color="#2563EB"
                    />
                </View>
            </View>

            <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                    <FontAwesome5
                        name="database"
                        size={19}
                        color="#2563EB"
                    />
                </View>
                <View style={styles.infoContent}>
                    <Text style={styles.infoTitle}>
                        Data Pengguna
                    </Text>
                    <Text style={styles.infoDescription}>
                        Daftar pengguna ditampilkan melalui koneksi API.
                    </Text>
                </View>
            </View>

            {loading ? (
                <View style={styles.centerContent}>
                    <ActivityIndicator
                        size="large"
                        color="#2563EB"
                    />
                    <Text style={styles.loadingText}>
                        Memuat data pengguna...
                    </Text>
                </View>
            ) : error ? (
                <View style={styles.centerContent}>
                    <View style={styles.errorIcon}>
                        <FontAwesome5
                            name="exclamation-triangle"
                            size={25}
                            color="#DC2626"
                        />
                    </View>
                    <Text style={styles.errorTitle}>
                        Data Tidak Tersedia
                    </Text>
                    <Text style={styles.errorText}>
                        {error}
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={users}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                    ListHeaderComponent={
                        <Text style={styles.sectionTitle}>
                            Daftar Pengguna
                        </Text>
                    }
                    renderItem={({ item }) => (
                        <Card
                            id={item.id}
                            sumberGambar={item.avatar}
                            judul={item.first_name}
                            keterangan={item.last_name}
                            navigasiDetail={false}
                        />
                    )}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                            Belum ada data pengguna.
                        </Text>
                    }
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FB",
        paddingHorizontal: 18,
        paddingTop: 22,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 22,
    },
    headerText: {
        flex: 1,
    },
    greeting: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.8,
        color: "#2563EB",
        marginBottom: 7,
    },
    title: {
        fontSize: 29,
        fontWeight: "800",
        color: "#172033",
    },
    subtitle: {
        fontSize: 13,
        color: "#718096",
        marginTop: 6,
    },
    headerIcon: {
        width: 55,
        height: 55,
        borderRadius: 17,
        backgroundColor: "#DBEAFE",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 12,
    },
    infoCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        padding: 15,
        marginBottom: 23,
        borderWidth: 1,
        borderColor: "#E8EDF5",
    },
    infoIcon: {
        width: 43,
        height: 43,
        borderRadius: 13,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 13,
    },
    infoContent: {
        flex: 1,
    },
    infoTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#243047",
    },
    infoDescription: {
        fontSize: 12,
        color: "#718096",
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#172033",
        marginBottom: 14,
    },
    listContent: {
        paddingBottom: 25,
    },
    centerContent: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
    },
    loadingText: {
        color: "#718096",
        fontSize: 13,
        marginTop: 12,
    },
    errorIcon: {
        width: 58,
        height: 58,
        borderRadius: 18,
        backgroundColor: "#FEE2E2",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 14,
    },
    errorTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#243047",
        marginBottom: 7,
    },
    errorText: {
        fontSize: 13,
        color: "#DC2626",
        textAlign: "center",
    },
    emptyText: {
        textAlign: "center",
        color: "#718096",
        marginTop: 20,
    },
});

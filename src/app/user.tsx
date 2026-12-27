import { FontAwesome5 } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    RefreshControl,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DeleteUser } from "../../api/DeleteUser";
import { GetUsersNew } from "../../api/GetUsersNew";
import { PesanError } from "../../api/PesanError";

type User = {
    id: number;
    nama: string;
    email: string;
};

export default function UserPage() {
    const [data, setData] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [pesanError, setPesanError] = useState("");
    const [deletingId, setDeletingId] = useState<number | null>(null);

    // Mengambil data pengguna
    const ambilData = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        try {
            const result = await GetUsersNew();

            setData(result.data.data ?? []);
            setPesanError("");
        } catch (error) {
            setPesanError(PesanError(error));
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Memuat data setiap halaman dibuka
    useFocusEffect(
        useCallback(() => {
            ambilData();
        }, [ambilData])
    );

    // Tambah pengguna
    const handleTambah = () => {
        router.push("/user-form");
    };

    // Edit pengguna
    const handleEdit = (user: User) => {
        router.push({
            pathname: "/user-form",
            params: {
                id: String(user.id),
                nama: user.nama,
                email: user.email,
            },
        });
    };

    // Hapus pengguna
    const handleHapus = (user: User) => {
        Alert.alert(
            "Konfirmasi Hapus",
            `Apakah kamu yakin ingin menghapus pengguna ${user.nama}?`,
            [
                {
                    text: "Batal",
                    style: "cancel",
                },
                {
                    text: "Ya, Hapus",
                    style: "destructive",
                    onPress: async () => {
                        setDeletingId(user.id);

                        try {
                            await DeleteUser(user.id);

                            setData((dataLama) =>
                                dataLama.filter(
                                    (item) => item.id !== user.id
                                )
                            );

                            Alert.alert(
                                "Berhasil",
                                "Data pengguna berhasil dihapus."
                            );
                        } catch (error) {
                            Alert.alert(
                                "Gagal Menghapus",
                                PesanError(error)
                            );
                        } finally {
                            setDeletingId(null);
                        }
                    },
                },
            ]
        );
    };

    // Kartu pengguna
    const renderUser = ({ item }: { item: User }) => {
        const sedangDihapus = deletingId === item.id;

        return (
            <View style={styles.userCard}>
                <View style={styles.userInfo}>
                    <View style={styles.avatar}>
                        <FontAwesome5
                            name="user"
                            size={21}
                            color="#168C91"
                        />
                    </View>

                    <View style={styles.userDetail}>
                        <Text style={styles.userName}>
                            {item.nama}
                        </Text>

                        <Text style={styles.userEmail}>
                            {item.email}
                        </Text>

                        <Text style={styles.userId}>
                            ID Pengguna: {item.id}
                        </Text>
                    </View>
                </View>

                <View style={styles.cardDivider} />

                <View style={styles.actionContainer}>
                    <Pressable
                        style={styles.editButton}
                        onPress={() => handleEdit(item)}
                        disabled={sedangDihapus}
                    >
                        <FontAwesome5
                            name="edit"
                            size={14}
                            color="#FFFFFF"
                        />
                        <Text style={styles.actionText}>
                            Edit
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.deleteButton}
                        onPress={() => handleHapus(item)}
                        disabled={sedangDihapus}
                    >
                        {sedangDihapus ? (
                            <ActivityIndicator
                                size="small"
                                color="#FFFFFF"
                            />
                        ) : (
                            <>
                                <FontAwesome5
                                    name="trash"
                                    size={14}
                                    color="#FFFFFF"
                                />
                                <Text style={styles.actionText}>
                                    Hapus
                                </Text>
                            </>
                        )}
                    </Pressable>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top", "left", "right"]}
        >
            <StatusBar barStyle="dark-content" />

            <View style={styles.container}>

                {/* HEADER DAN TOMBOL KEMBALI */}
                <View style={styles.header}>
                    <Pressable
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <FontAwesome5
                            name="arrow-left"
                            size={16}
                            color="#153B5B"
                        />
                    </Pressable>

                    <View style={styles.headerText}>
                        <Text style={styles.title}>
                            Data Pengguna
                        </Text>

                        <Text style={styles.subtitle}>
                            Kelola data pengguna aplikasi.
                        </Text>
                    </View>

                    <View style={styles.headerIcon}>
                        <FontAwesome5
                            name="users"
                            size={23}
                            color="#168C91"
                        />
                    </View>
                </View>

                {/* INFORMASI TOTAL PENGGUNA */}
                <View style={styles.summaryCard}>
                    <View style={styles.summaryIcon}>
                        <FontAwesome5
                            name="user-friends"
                            size={21}
                            color="#168C91"
                        />
                    </View>

                    <View>
                        <Text style={styles.summaryLabel}>
                            Total Pengguna
                        </Text>

                        <Text style={styles.summaryNumber}>
                            {data.length} User
                        </Text>
                    </View>
                </View>

                {/* TOMBOL AKSI */}
                <View style={styles.toolbar}>
                    <Pressable
                        style={styles.addButton}
                        onPress={handleTambah}
                    >
                        <FontAwesome5
                            name="plus"
                            size={14}
                            color="#FFFFFF"
                        />

                        <Text style={styles.addButtonText}>
                            Tambah User
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.refreshButton}
                        onPress={() => ambilData(true)}
                        disabled={loading || refreshing}
                    >
                        <FontAwesome5
                            name="sync-alt"
                            size={14}
                            color="#168C91"
                        />

                        <Text style={styles.refreshButtonText}>
                            Refresh
                        </Text>
                    </Pressable>
                </View>

                {/* JUDUL DAFTAR */}
                <View style={styles.listHeader}>
                    <Text style={styles.listTitle}>
                        Daftar Pengguna
                    </Text>

                    <Text style={styles.listCount}>
                        {data.length} data
                    </Text>
                </View>

                {/* LOADING */}
                {loading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator
                            size="large"
                            color="#168C91"
                        />

                        <Text style={styles.loadingText}>
                            Memuat data pengguna...
                        </Text>
                    </View>
                ) : pesanError ? (
                    /* ERROR */
                    <View style={styles.errorContainer}>
                        <FontAwesome5
                            name="exclamation-circle"
                            size={35}
                            color="#DC2626"
                        />

                        <Text style={styles.errorTitle}>
                            Gagal Memuat Data
                        </Text>

                        <Text style={styles.errorMessage}>
                            {pesanError}
                        </Text>

                        <Pressable
                            style={styles.retryButton}
                            onPress={() => ambilData()}
                        >
                            <Text style={styles.retryText}>
                                Coba Lagi
                            </Text>
                        </Pressable>

                        <Pressable
                            style={styles.loginButton}
                            onPress={() => router.replace("/login")}
                        >
                            <Text style={styles.loginText}>
                                Kembali ke Login
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    /* DAFTAR PENGGUNA */
                    <FlatList
                        data={data}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={renderUser}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={[
                            styles.listContent,
                            data.length === 0 && styles.emptyList,
                        ]}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={() => ambilData(true)}
                                colors={["#168C91"]}
                                tintColor="#168C91"
                            />
                        }
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <FontAwesome5
                                    name="users"
                                    size={40}
                                    color="#CBD5E1"
                                />

                                <Text style={styles.emptyTitle}>
                                    Belum Ada Pengguna
                                </Text>

                                <Text style={styles.emptyMessage}>
                                    Silakan tambahkan pengguna baru.
                                </Text>
                            </View>
                        }
                    />
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F3F7FA",
    },

    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 12,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 22,
    },

    backButton: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
        borderWidth: 1,
        borderColor: "#E5EDF2",
    },

    headerText: {
        flex: 1,
    },

    title: {
        fontSize: 23,
        fontWeight: "800",
        color: "#153B5B",
    },

    subtitle: {
        fontSize: 12,
        color: "#718096",
        marginTop: 5,
    },

    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: "#DDF3F1",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 8,
    },

    summaryCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 17,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#E5EDF2",
    },

    summaryIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: "#DDF3F1",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 14,
    },

    summaryLabel: {
        fontSize: 13,
        color: "#718096",
    },

    summaryNumber: {
        fontSize: 21,
        fontWeight: "800",
        color: "#153B5B",
        marginTop: 3,
    },

    toolbar: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 24,
    },

    addButton: {
        flex: 1,
        height: 48,
        backgroundColor: "#168C91",
        borderRadius: 11,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },

    addButtonText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "700",
    },

    refreshButton: {
        height: 48,
        paddingHorizontal: 16,
        backgroundColor: "#DDF3F1",
        borderRadius: 11,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
    },

    refreshButtonText: {
        color: "#168C91",
        fontSize: 12,
        fontWeight: "700",
    },

    listHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 13,
    },

    listTitle: {
        fontSize: 17,
        fontWeight: "800",
        color: "#153B5B",
    },

    listCount: {
        fontSize: 11,
        color: "#718096",
    },

    listContent: {
        paddingBottom: 25,
    },

    userCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 13,
        borderWidth: 1,
        borderColor: "#E5EDF2",
        elevation: 2,
        shadowColor: "#153B5B",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.06,
        shadowRadius: 5,
    },

    userInfo: {
        flexDirection: "row",
        alignItems: "center",
    },

    avatar: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: "#DDF3F1",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 13,
    },

    userDetail: {
        flex: 1,
    },

    userName: {
        fontSize: 15,
        fontWeight: "800",
        color: "#153B5B",
    },

    userEmail: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 5,
    },

    userId: {
        fontSize: 11,
        color: "#94A3B8",
        marginTop: 5,
    },

    cardDivider: {
        height: 1,
        backgroundColor: "#EDF2F7",
        marginTop: 15,
        marginBottom: 13,
    },

    actionContainer: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 9,
    },

    editButton: {
        backgroundColor: "#168C91",
        paddingHorizontal: 17,
        paddingVertical: 10,
        borderRadius: 9,
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },

    deleteButton: {
        backgroundColor: "#DC2626",
        paddingHorizontal: 17,
        paddingVertical: 10,
        borderRadius: 9,
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        minWidth: 90,
        justifyContent: "center",
    },

    actionText: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "700",
    },

    centerContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },

    loadingText: {
        fontSize: 13,
        color: "#718096",
        marginTop: 12,
    },

    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
    },

    errorTitle: {
        fontSize: 17,
        fontWeight: "800",
        color: "#153B5B",
        marginTop: 13,
    },

    errorMessage: {
        fontSize: 12,
        color: "#64748B",
        textAlign: "center",
        marginTop: 8,
        lineHeight: 19,
    },

    retryButton: {
        backgroundColor: "#168C91",
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 9,
        marginTop: 20,
    },

    retryText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "700",
    },

    loginButton: {
        padding: 12,
        marginTop: 5,
    },

    loginText: {
        color: "#153B5B",
        fontSize: 12,
        fontWeight: "700",
    },

    emptyList: {
        flexGrow: 1,
    },

    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 55,
    },

    emptyTitle: {
        fontSize: 16,
        fontWeight: "800",
        color: "#153B5B",
        marginTop: 15,
    },

    emptyMessage: {
        fontSize: 12,
        color: "#718096",
        marginTop: 6,
    },
});

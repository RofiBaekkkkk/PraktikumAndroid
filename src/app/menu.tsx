import { FontAwesome5 } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";

import {
    Alert,
    Pressable,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { setToken } from "../../api/Token";

export default function MenuUtama() {
    const [activeMenu, setActiveMenu] = useState("");

    const handleMenu = (menu: string) => {
        setActiveMenu(menu);

        switch (menu) {
            case "Prodi":
                router.push("/prodi");
                break;

            case "User":
                router.push("/user");
                break;

            case "Profil":
                router.push("/profil-aplikasi");
                break;
        }

        setTimeout(() => setActiveMenu(""), 200);
    };

    const handleLogout = () => {
        Alert.alert(
            "Konfirmasi Logout",
            "Apakah kamu yakin ingin keluar dari aplikasi?",
            [
                {
                    text: "Batal",
                    style: "cancel",
                },
                {
                    text: "Ya, Logout",
                    style: "destructive",
                    onPress: () => {
                        setToken("");
                        router.replace("/login");
                    },
                },
            ]
        );
    };

    const menuItems = [
        {
            title: "Prodi",
            description: "Data program studi",
            icon: "graduation-cap",
            color: "#2563EB",
            background: "#EFF6FF",
        },
        {
            title: "User",
            description: "Kelola pengguna",
            icon: "users",
            color: "#059669",
            background: "#ECFDF5",
        },
        {
            title: "Profil",
            description: "Profil Aplikasi",
            icon: "th-large",
            color: "#D97706",
            background: "#FFFBEB",
        },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.container}>

                {/* HEADER */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>
                            SELAMAT DATANG
                        </Text>

                        <Text style={styles.title}>
                            Menu Utama
                        </Text>

                        <Text style={styles.subtitle}>
                            Silakan pilih menu yang ingin kamu gunakan.
                        </Text>
                    </View>

                    <View style={styles.headerIcon}>
                        <FontAwesome5
                            name="layer-group"
                            size={24}
                            color="#2563EB"
                        />
                    </View>
                </View>

                {/* INFORMASI */}
                <View style={styles.infoCard}>
                    <View style={styles.infoIcon}>
                        <FontAwesome5
                            name="info-circle"
                            size={19}
                            color="#2563EB"
                        />
                    </View>

                    <View style={styles.infoTextContainer}>
                        <Text style={styles.infoTitle}>
                            Dashboard Aplikasi
                        </Text>

                        <Text style={styles.infoDescription}>
                            Akses fitur aplikasi melalui menu di bawah ini.
                        </Text>
                    </View>
                </View>

                {/* MENU */}
                <Text style={styles.sectionTitle}>
                    Pilihan Menu
                </Text>

                <View style={styles.menuGrid}>
                    {menuItems.map((item) => (
                        <Pressable
                            key={item.title}
                            onPress={() => handleMenu(item.title)}
                            onPressIn={() => setActiveMenu(item.title)}
                            onPressOut={() => setActiveMenu("")}
                            style={[
                                styles.menuCard,
                                activeMenu === item.title &&
                                    styles.menuCardPressed,
                            ]}
                        >
                            <View
                                style={[
                                    styles.menuIcon,
                                    { backgroundColor: item.background },
                                ]}
                            >
                                <FontAwesome5
                                    name={item.icon}
                                    size={27}
                                    color={item.color}
                                />
                            </View>

                            <Text style={styles.menuTitle}>
                                {item.title}
                            </Text>

                            <Text style={styles.menuDescription}>
                                {item.description}
                            </Text>

                            <View style={styles.arrowContainer}>
                                <FontAwesome5
                                    name="arrow-right"
                                    size={13}
                                    color={item.color}
                                />
                            </View>
                        </Pressable>
                    ))}

                    {/* LOGOUT */}
                    <Pressable
                        onPress={handleLogout}
                        style={({ pressed }) => [
                            styles.menuCard,
                            styles.logoutCard,
                            pressed && styles.menuCardPressed,
                        ]}
                    >
                        <View style={styles.logoutIcon}>
                            <FontAwesome5
                                name="sign-out-alt"
                                size={27}
                                color="#DC2626"
                            />
                        </View>

                        <Text style={styles.menuTitle}>
                            Logout
                        </Text>

                        <Text style={styles.menuDescription}>
                            Keluar dari aplikasi
                        </Text>

                        <View style={styles.arrowContainer}>
                            <FontAwesome5
                                name="arrow-right"
                                size={13}
                                color="#DC2626"
                            />
                        </View>
                    </Pressable>
                </View>

                {/* FOOTER */}
                <View style={styles.footer}>
                    <View style={styles.footerLine} />

                    <Text style={styles.footerText}>
                        APLIKASI PRAKTIKUM REACT NATIVE
                    </Text>

                    <Text style={styles.footerVersion}>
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
        backgroundColor: "#F5F7FB",
    },

    container: {
        flex: 1,
        paddingHorizontal: 22,
        paddingTop: 30,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 25,
    },

    greeting: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 2,
        color: "#2563EB",
        marginBottom: 8,
    },

    title: {
        fontSize: 29,
        fontWeight: "800",
        color: "#172033",
    },

    subtitle: {
        fontSize: 13,
        color: "#718096",
        marginTop: 7,
    },

    headerIcon: {
        width: 55,
        height: 55,
        borderRadius: 17,
        backgroundColor: "#DBEAFE",
        alignItems: "center",
        justifyContent: "center",
    },

    infoCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        marginBottom: 27,
        borderWidth: 1,
        borderColor: "#E8EDF5",
    },

    infoIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: "#EFF6FF",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 13,
    },

    infoTextContainer: {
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
        marginBottom: 15,
    },

    menuGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },

    menuCard: {
        width: "48%",
        minHeight: 170,
        backgroundColor: "#FFFFFF",
        borderRadius: 19,
        padding: 17,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#E8EDF5",
        elevation: 3,
        shadowColor: "#64748B",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 8,
    },

    menuCardPressed: {
        opacity: 0.75,
        transform: [{ scale: 0.97 }],
    },

    menuIcon: {
        width: 53,
        height: 53,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },

    menuTitle: {
        fontSize: 17,
        fontWeight: "800",
        color: "#243047",
    },

    menuDescription: {
        fontSize: 11,
        color: "#8994A6",
        marginTop: 5,
    },

    arrowContainer: {
        position: "absolute",
        right: 17,
        bottom: 18,
    },

    logoutCard: {
        backgroundColor: "#FFF7F7",
        borderColor: "#FEE2E2",
    },

    logoutIcon: {
        width: 53,
        height: 53,
        borderRadius: 16,
        backgroundColor: "#FEE2E2",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },

    footer: {
        alignItems: "center",
        marginTop: 20,
        paddingBottom: 20,
    },

    footerLine: {
        height: 1,
        backgroundColor: "#E2E8F0",
        width: "100%",
        marginBottom: 17,
    },

    footerText: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1.2,
        color: "#64748B",
    },

    footerVersion: {
        fontSize: 11,
        color: "#A0AEC0",
        marginTop: 5,
    },
});

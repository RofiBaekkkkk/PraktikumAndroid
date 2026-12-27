import { FontAwesome5 } from "@expo/vector-icons";
import { Image } from "expo-image";
import {
  StyleSheet,
  Text,
  View,
} from "react-native";

const profileImage = require("../assets/images/snappy.png");

export default function Profil() {
    return (
        <View style={styles.container}>
            {/* Dekorasi */}
            <View style={styles.decorationTop}>
                <FontAwesome5
                    name="water"
                    size={35}
                    color="#B9DEDF"
                />
            </View>

            {/* Foto Profil */}
            <View style={styles.imageWrapper}>
                <Image
                    source={profileImage}
                    style={styles.profileImage}
                    contentFit="cover"
                />

                <View style={styles.statusIndicator} />
            </View>

            {/* Identitas */}
            <Text style={styles.label}>
                PROFIL PENGEMBANG
            </Text>

            <Text style={styles.nama}>
                Muhammad Rofi Abrarur Rahman
            </Text>

            <Text style={styles.jabatan}>
                Information Technology
            </Text>

            <View style={styles.divider} />

            {/* Informasi NIM */}
            <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                    <FontAwesome5
                        name="id-card"
                        size={17}
                        color="#168C91"
                    />
                </View>

                <View style={styles.infoText}>
                    <Text style={styles.infoLabel}>
                        Nomor Induk Mahasiswa
                    </Text>

                    <Text style={styles.infoValue}>
                        2310010670
                    </Text>
                </View>
            </View>

            {/* Informasi Program Studi */}
            <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                    <FontAwesome5
                        name="graduation-cap"
                        size={17}
                        color="#168C91"
                    />
                </View>

                <View style={styles.infoText}>
                    <Text style={styles.infoLabel}>
                        Program Studi
                    </Text>

                    <Text style={styles.infoValue}>
                        Information Technology
                    </Text>
                </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
                <FontAwesome5
                    name="globe"
                    size={16}
                    color="#168C91"
                />

                <Text style={styles.footerText}>
                    Technology for a Better Future
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 24,
        backgroundColor: "#FFFFFF",
    },

    decorationTop: {
        position: "absolute",
        right: 18,
        top: 16,
        opacity: 0.65,
    },

    imageWrapper: {
        width: 112,
        height: 112,
        borderRadius: 56,
        padding: 4,
        borderWidth: 3,
        borderColor: "#A9DCDD",
        marginTop: 10,
        marginBottom: 17,
    },

    profileImage: {
        width: "100%",
        height: "100%",
        borderRadius: 50,
    },

    statusIndicator: {
        position: "absolute",
        right: 5,
        bottom: 5,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: "#168C91",
        borderWidth: 3,
        borderColor: "#FFFFFF",
    },

    label: {
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 2,
        color: "#168C91",
        marginBottom: 8,
    },

    nama: {
        fontSize: 19,
        fontWeight: "800",
        color: "#153B5B",
        textAlign: "center",
        marginBottom: 6,
    },

    jabatan: {
        fontSize: 13,
        color: "#718797",
        textAlign: "center",
    },

    divider: {
        height: 1,
        width: "100%",
        backgroundColor: "#DCE9EF",
        marginVertical: 23,
    },

    infoCard: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        padding: 13,
        backgroundColor: "#F3F7FA",
        borderRadius: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#E1EBF0",
    },

    infoIcon: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: "#DDF3F1",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    infoText: {
        flex: 1,
    },

    infoLabel: {
        fontSize: 11,
        color: "#8293A0",
        marginBottom: 4,
    },

    infoValue: {
        fontSize: 14,
        fontWeight: "700",
        color: "#153B5B",
    },

    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 18,
        gap: 9,
    },

    footerText: {
        fontSize: 11,
        fontWeight: "600",
        fontStyle: "italic",
        color: "#168C91",
    },
});

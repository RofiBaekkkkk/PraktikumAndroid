import { FontAwesome5 } from "@expo/vector-icons";
import {
    StyleSheet,
    Text,
    View,
} from "react-native";
import Profil from "../../../components/Profil";

export default function About() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerText}>
                    <Text style={styles.greeting}>
                        INFORMASI APLIKASI
                    </Text>
                    <Text style={styles.title}>
                        About
                    </Text>
                    <Text style={styles.subtitle}>
                        Profil pengembang dan informasi aplikasi.
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <FontAwesome5
                        name="user-circle"
                        size={25}
                        color="#2563EB"
                    />
                </View>
            </View>

            <View style={styles.infoCard}>
                <View style={styles.infoIcon}>
                    <FontAwesome5
                        name="id-card"
                        size={19}
                        color="#2563EB"
                    />
                </View>

                <View style={styles.infoContent}>
                    <Text style={styles.infoTitle}>
                        Profil Pengembang
                    </Text>
                    <Text style={styles.infoDescription}>
                        Informasi mengenai identitas pengembang aplikasi.
                    </Text>
                </View>
            </View>

            <View style={styles.profileContainer}>
                <Profil />
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    APLIKASI PRAKTIKUM REACT NATIVE
                </Text>
                <Text style={styles.footerVersion}>
                    Powered by Expo
                </Text>
            </View>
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
        marginBottom: 20,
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
    profileContainer: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 17,
        borderWidth: 1,
        borderColor: "#E8EDF5",
        overflow: "hidden",
    },
    footer: {
        alignItems: "center",
        paddingVertical: 16,
    },
    footerText: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#64748B",
    },
    footerVersion: {
        fontSize: 11,
        color: "#A0AEC0",
        marginTop: 5,
    },
});

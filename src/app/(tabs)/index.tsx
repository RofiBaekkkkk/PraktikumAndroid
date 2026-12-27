import { FontAwesome5 } from "@expo/vector-icons";
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import Card from "../../../components/Card";

const dataCard = require("../../../assets/dataCard.json");

export default function Index() {
    return (
        <View style={styles.container}>
            <FlatList
                data={dataCard.posts}
                keyExtractor={(item: any) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={
                    <View>
                        <View style={styles.header}>
                            <View style={styles.headerText}>
                                <Text style={styles.greeting}>
                                    SELAMAT DATANG
                                </Text>
                                <Text style={styles.title}>
                                    Beranda
                                </Text>
                                <Text style={styles.subtitle}>
                                    Jelajahi informasi Masjid Nabawi.
                                </Text>
                            </View>

                            <View style={styles.headerIcon}>
                                <FontAwesome5
                                    name="mosque"
                                    size={25}
                                    color="#2563EB"
                                />
                            </View>
                        </View>

                        <View style={styles.infoCard}>
                            <View style={styles.infoIcon}>
                                <FontAwesome5
                                    name="info-circle"
                                    size={20}
                                    color="#2563EB"
                                />
                            </View>
                            <View style={styles.infoContent}>
                                <Text style={styles.infoTitle}>
                                    Mengenal Masjid Nabawi
                                </Text>
                                <Text style={styles.infoDescription}>
                                    Temukan informasi dan keistimewaan
                                    Masjid Nabawi melalui daftar berikut.
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.sectionTitle}>
                            Jelajahi Informasi
                        </Text>
                    </View>
                }
                renderItem={({ item }: any) => (
                    <Card
                        id={item.id}
                        sumberGambar={item.sumberGambar}
                        judul={item.judul}
                        keterangan={item.keterangan}
                    />
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        Belum ada informasi untuk ditampilkan.
                    </Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    listContent: {
        paddingHorizontal: 18,
        paddingTop: 22,
        paddingBottom: 25,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 23,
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
        padding: 16,
        marginBottom: 25,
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
        marginBottom: 5,
    },
    infoDescription: {
        fontSize: 12,
        lineHeight: 18,
        color: "#718096",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#172033",
        marginBottom: 15,
    },
    emptyText: {
        textAlign: "center",
        color: "#718096",
        marginTop: 25,
    },
});

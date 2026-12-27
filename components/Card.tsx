import { FontAwesome5 } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Props = {
    id: number;
    sumberGambar: string;
    judul: string;
    keterangan: string;
    navigasiDetail?: boolean;
};

export default function Card({
    id,
    sumberGambar,
    judul,
    keterangan,
    navigasiDetail = true,
}: Props) {
    const isiCard = (
        <View style={styles.panel}>
            <View style={styles.imageContainer}>
                <Image
                    style={styles.image}
                    source={{ uri: sumberGambar }}
                    contentFit="cover"
                />
            </View>

            <View style={styles.description}>
                <Text style={styles.judul} numberOfLines={2}>
                    {judul}
                </Text>

                <Text style={styles.keterangan} numberOfLines={3}>
                    {keterangan}
                </Text>

                {navigasiDetail && (
                    <View style={styles.detailLabel}>
                        <Text style={styles.detailText}>
                            Lihat detail
                        </Text>

                        <FontAwesome5
                            name="arrow-right"
                            size={11}
                            color="#168C91"
                        />
                    </View>
                )}
            </View>

            <View style={styles.decoration}>
                <FontAwesome5
                    name="water"
                    size={19}
                    color="#B9DEDF"
                />
            </View>
        </View>
    );

    if (!navigasiDetail) {
        return isiCard;
    }

    return (
        <Pressable
            onPress={() => {
                router.push({
                    pathname: "/details/[id]",
                    params: { id: id.toString() },
                });
            }}
            style={({ pressed }) => [
                pressed && styles.cardPressed,
            ]}
        >
            {isiCard}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    panel: {
        backgroundColor: "#FFFFFF",
        padding: 13,
        borderRadius: 18,
        marginBottom: 15,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#DCE9EF",
        elevation: 3,
        shadowColor: "#153B5B",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.08,
        shadowRadius: 7,
    },

    imageContainer: {
        width: 86,
        height: 86,
        borderRadius: 14,
        overflow: "hidden",
        backgroundColor: "#DDF3F1",
        marginRight: 14,
    },

    image: {
        width: "100%",
        height: "100%",
    },

    description: {
        flex: 1,
        justifyContent: "center",
        paddingRight: 10,
    },

    judul: {
        fontSize: 16,
        fontWeight: "800",
        color: "#153B5B",
        marginBottom: 6,
    },

    keterangan: {
        fontSize: 12,
        lineHeight: 18,
        color: "#718797",
    },

    detailLabel: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 9,
        gap: 7,
    },

    detailText: {
        fontSize: 11,
        fontWeight: "700",
        color: "#168C91",
    },

    decoration: {
        position: "absolute",
        right: 12,
        top: 10,
        opacity: 0.65,
    },

    cardPressed: {
        opacity: 0.75,
        transform: [{ scale: 0.98 }],
    },
});

import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import UniversalAdd from "@/modules/products/atoms/UniversalAdd";
import { RFValue } from "react-native-responsive-fontsize";
import { CartItem as CartItemType } from "../api/slice";
import { Product } from "@/types/models";

const OrderItem = ({ item }: { item: CartItemType }) => {
    return (
        <View style={styles.flexRow}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: item?.image_uri }} style={styles.img} />
                {/* mapping CartItem back simply by spreading to satisfy Product expectations for UniversalAdd */}
                <UniversalAdd item={{ ...item } as unknown as Product} />
            </View>
            <View style={styles.itemContainer}>
                <Text style={styles.itemName}>{item?.name}</Text>
                <Text style={styles.itemDetails}>
                    {item?.price} x {item?.quantity}
                </Text>
                <Text style={styles.itemTotal}>Total: ${item.totalPrice}</Text>
            </View>
        </View>
    );
};

export default OrderItem;

const styles = StyleSheet.create({
    flexRow: {
        justifyContent: "space-between",
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 15,
        borderBottomWidth: 10,
        borderColor: "#f0f2f5",
        padding: 10,
    },
    imageContainer: {
        width: "25%",
        justifyContent: "center",
        alignItems: "center",
    },
    img: {
        resizeMode: "contain",
        borderWidth: 1,
        height: 90,
        borderColor: "#ccc",
        width: "100%",
        marginBottom: 10,
    },
    itemContainer: {
        width: "70%",
    },
    itemName: {
        fontSize: RFValue(12),
        fontWeight: "500",
        color: "black",
    },
    itemDetails: {
        fontSize: RFValue(10),
        color: "#666",
        marginTop: 4,
    },
    itemTotal: {
        fontSize: RFValue(12),
        fontWeight: "600",
        color: "black",
        marginTop: 8,
    },
});

import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { screenWidth } from "@/utils/Constants";
import { navigate } from "@/navigation/NavigationUtil";

interface SponsorsData {
    data: { image_uri: string }[];
}

const Sponsors = ({ data }: { data: SponsorsData }) => {
    return (
        <Pressable
            style={styles.container}
            onPress={() => navigate("MainNavigator", { screen: "Categories" })}
        >
            <Image
                style={styles.img}
                source={{ uri: data?.data[0]!.image_uri }}
            />
        </Pressable>
    );
};

export default Sponsors;

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 15,
        height: 80,
        width: screenWidth - 30,
        justifyContent: "center",
        alignItems: "center",
    },
    img: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
        borderRadius: 15,
    },
});

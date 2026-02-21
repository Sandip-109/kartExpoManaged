import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "@/utils/Constants";
import Icon from "@/components/atoms/Icon";
import RollingContent from "react-native-rolling-bar";
import { searchItems } from "@/utils/db";

const isOnImage = require("@/assets/icons/switch_on.png");
const isOffImage = require("@/assets/icons/switch_off.png");

const SearchBar = () => {
    const [isOn, setIsOn] = useState(false);

    const toggleSwitch = () => {
        setIsOn(!isOn);
    };

    const imageSource = isOn ? isOnImage : isOffImage;

    return (
        <View style={styles.container}>
            <Pressable onPress={toggleSwitch} style={styles.toggleContainer}>
                <Text style={styles.brandText}>Brand Mall</Text>
                <Image source={imageSource} style={styles.switchIcon} />
            </Pressable>

            <Pressable style={styles.searchContainer}>
                <Icon
                    name="search"
                    iconFamily="Ionicons"
                    size={20}
                    color="black"
                />
                {/* @ts-ignore */}
                <RollingContent
                    interval={3000}
                    defaultStyle={false}
                    customStyle={styles.textContainer}
                >
                    {searchItems.map((item, index) => {
                        return (
                            <Text key={index} style={styles.contentText}>
                                {item}
                            </Text>
                        );
                    })}
                </RollingContent>
            </Pressable>
        </View>
    );
};

export default SearchBar;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    toggleContainer: {
        width: "16%",
        justifyContent: "center",
        alignItems: "center",
    },
    brandText: {
        fontWeight: "700",
        fontSize: RFValue(8),
        color: Colors.text,
    },
    switchIcon: {
        width: "100%",
        height: 30,
        marginTop: 4,
        resizeMode: "contain",
    },
    textContainer: {
        flex: 1,
        height: 40,
        color: "black",
        marginLeft: 5,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        width: "80%",
        backgroundColor: "#fafafa",
        borderWidth: 2,
        borderColor: "#ccc",
        paddingHorizontal: 10,
    },
    contentText: { fontSize: RFValue(10), color: Colors.text },
});

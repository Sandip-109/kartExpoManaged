import {
    Image,
    ImageSourcePropType,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import React from "react";
import { RFValue } from "react-native-responsive-fontsize";

type MenuItemProps = {
    item: { name: string; iconUri: ImageSourcePropType };
    isFocused: boolean;
    onSelect: () => void;
};

const MenuItem = ({ item, isFocused, onSelect }: MenuItemProps) => {
    return (
        <TouchableOpacity
            style={[styles.container, isFocused && styles.focused]}
            onPress={onSelect}
        >
            <Image source={item?.iconUri} style={styles.icon} />
            <Text
                style={[
                    styles.text,
                    isFocused ? styles.textFocused : styles.textUnfocused,
                ]}
            >
                {item?.name}
            </Text>
        </TouchableOpacity>
    );
};

export default MenuItem;

const styles = StyleSheet.create({
    container: {
        padding: 5,
        width: "23%",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12,
        backgroundColor: "#f0f0f0",
    },
    focused: {
        backgroundColor: "black",
    },
    icon: {
        width: RFValue(18),
        height: RFValue(18),
        marginVertical: 4,
    },
    text: {
        fontWeight: "bold",
        fontStyle: "italic",
        fontSize: RFValue(10),
    },
    textFocused: {
        color: "white",
    },
    textUnfocused: {
        color: "black",
    },
});

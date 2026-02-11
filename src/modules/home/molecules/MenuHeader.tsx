import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import Animated, {
    interpolate,
    useAnimatedStyle,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { menuData } from "@/utils/db";
import MenuItem from "../atoms/MenuItem";

type MenuHeaderProps = {
    scrollY: any;
};

const MenuHeader = ({ scrollY }: MenuHeaderProps) => {
    const [focusedIndex, setFocusedIndex] = useState(0);

    const opacityFadingStyles = useAnimatedStyle(() => {
        const opacity = interpolate(scrollY.value, [0, 80], [1, 0]);
        return { opacity };
    });

    return (
        <Animated.View style={[styles.container, opacityFadingStyles]}>
            <View style={styles.flexRow}>
                {menuData.map((item, index) => (
                    <MenuItem
                        key={index}
                        item={item}
                        isFocused={index === focusedIndex}
                        onSelect={() => setFocusedIndex(index)}
                    />
                ))}
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    flexRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginVertical: 5,
    },
});

export default MenuHeader;

import { View, Text, StyleSheet, Platform } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    interpolate,
} from "react-native-reanimated";
import { screenHeight } from "@/utils/Constants";
import MenuHeader from "./molecules/MenuHeader";

const Home = () => {
    const { top } = useSafeAreaInsets();

    const scrollYGlobal = useSharedValue(0);
    const moveUpStyle = useAnimatedStyle(() => {
        const translateY = interpolate(
            scrollYGlobal.value,
            [0, 100],
            [0, -100],
            "clamp",
        );

        return {
            transform: [{ translateY: translateY }],
        };
    }, []);

    return (
        <View style={styles.container}>
            <View
                style={{ height: Platform.select({ ios: 0, android: top }) }}
            />
            <Animated.View style={[moveUpStyle]}>
                <View>
                    <MenuHeader scrollY={scrollYGlobal} />
                </View>
            </Animated.View>

            <Animated.View style={[moveUpStyle, { height: screenHeight }]} />

            <Animated.View />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
});

export default Home;

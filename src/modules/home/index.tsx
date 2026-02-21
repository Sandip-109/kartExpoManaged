import { View, StyleSheet } from "react-native";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    interpolate,
} from "react-native-reanimated";
import { screenHeight } from "@/utils/Constants";
import MenuHeader from "./molecules/MenuHeader";
import SearchBar from "./molecules/SearchBar";
import MainList from "./templates/MainList";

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
        <View style={[styles.container]}>
            <Animated.View style={[moveUpStyle]}>
                <View>
                    <View style={{ paddingTop: top, backgroundColor: "#fff" }}>
                        <MenuHeader scrollY={scrollYGlobal} />
                    </View>
                    <SearchBar />
                </View>
            </Animated.View>

            <Animated.View
                style={[moveUpStyle, { height: screenHeight * 0.8 }]}
            >
                <MainList scrollYGlobal={scrollYGlobal} />
            </Animated.View>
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

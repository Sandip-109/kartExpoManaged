import { View, StyleSheet, LayoutChangeEvent } from "react-native";
import React, { useState } from "react";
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

    const [headerHeight, setHeaderHeight] = useState(0);
    const [menuHeaderHeight, setMenuHeaderHeight] = useState(0);

    const moveUpStyle = useAnimatedStyle(() => {
        const translateY = interpolate(
            scrollYGlobal.value,
            [0, menuHeaderHeight || 80],
            [0, -(menuHeaderHeight || 80)],
            "clamp",
        );

        return {
            transform: [{ translateY }],
        };
    }, [menuHeaderHeight]);

    return (
        <View style={styles.container}>
            <View style={StyleSheet.absoluteFill}>
                <MainList
                    scrollYGlobal={scrollYGlobal}
                    headerHeight={headerHeight || 140}
                />
            </View>

            <Animated.View
                style={[styles.headerContainer, moveUpStyle]}
                onLayout={(e: LayoutChangeEvent) =>
                    setHeaderHeight(e.nativeEvent.layout.height)
                }
            >
                <View style={{ paddingTop: top, backgroundColor: "#fff" }}>
                    <View
                        onLayout={(e: LayoutChangeEvent) =>
                            setMenuHeaderHeight(e.nativeEvent.layout.height)
                        }
                    >
                        <MenuHeader scrollY={scrollYGlobal} />
                    </View>
                </View>
                <SearchBar />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    headerContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        zIndex: 10,
    },
});

export default Home;

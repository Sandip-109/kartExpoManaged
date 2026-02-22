import { StyleSheet, View } from "react-native";
import React, { useEffect } from "react";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    cancelAnimation,
    Easing,
} from "react-native-reanimated";

type DotsProps = {
    active: number;
    index: number;
};

const Dots = ({ active, index }: DotsProps) => {
    const progress = useSharedValue(0);

    useEffect(() => {
        if (active === index) {
            // Cancel any ongoing animations
            cancelAnimation(progress);
            // Immediately start from 0
            progress.value = 0;
            // Animate to 1 over precisely 3500ms (the autoPlayInterval)
            progress.value = withTiming(1, {
                duration: 3500,
                // Linear easing makes it a steady progress bar
                easing: Easing.linear,
            });
        } else {
            cancelAnimation(progress);
            progress.value = 0;
        }
    }, [active, index]); // Crucial: removed `progress` from dependency array

    const animatedStyle = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
    }));

    return (
        <View
            style={{
                width: active === index ? 35 : 20,
                height: 4,
                borderRadius: 50,
                backgroundColor: "#dfdfdf",
                overflow: "hidden",
                marginHorizontal: 5,
            }}
        >
            <Animated.View
                style={[
                    {
                        height: "100%",
                        backgroundColor: "#000",
                        borderRadius: 50,
                        // Ensure it starts from left side
                        position: "absolute",
                        left: 0,
                    },
                    animatedStyle,
                ]}
            />
        </View>
    );
};

export default Dots;

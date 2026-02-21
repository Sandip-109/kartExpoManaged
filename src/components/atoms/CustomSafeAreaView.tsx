import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import React, { ReactNode } from "react";
import { Colors } from "@/utils/Constants";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

type CustomSafeAreaViewProps = {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
};

const CustomSafeAreaView = ({ children, style }: CustomSafeAreaViewProps) => {
    return (
        <View
            style={[
                styles.container,
                { paddingTop: useSafeAreaInsets().top },
                style,
            ]}
        >
            {children}
        </View>
    );
};

export default CustomSafeAreaView;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
});

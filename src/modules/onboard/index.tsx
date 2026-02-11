import { View, Text, StyleSheet, Image } from "react-native";
import React, { useEffect } from "react";
import { Colors, screenHeight, screenWidth } from "@/utils/Constants";
import { useFonts } from "expo-font";
import { resetAndNavigate } from "@/navigation/NavigationUtil";

const Splash = () => {
    const [fontsLoaded] = useFonts({
        "CormorantGaramond-Regular": require("../../../assets/fonts/CormorantGaramond-Regular.ttf"),
        "CormorantGaramond-Medium": require("../../../assets/fonts/CormorantGaramond-Medium.ttf"),
        "Tinos-Regular": require("../../../assets/fonts/Tinos-Regular.ttf"),
        "Tinos-Bold": require("../../../assets/fonts/Tinos-Bold.ttf"),
    });

    useEffect(() => {
        if (fontsLoaded) {
            const timeoutId = setTimeout(() => {
                resetAndNavigate("MainNavigator");
            }, 1000);

            return () => clearTimeout(timeoutId);
        }
    }, [fontsLoaded]);

    return (
        <View style={styles.container}>
            <Image
                source={require("@/assets/images/logo_t.png")}
                style={styles.image}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: screenWidth * 0.35,
        height: screenHeight * 0.35,
        resizeMode: "contain",
    },
});

export default Splash;

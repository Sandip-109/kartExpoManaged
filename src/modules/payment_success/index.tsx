import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import { Colors, screenWidth } from "@/utils/Constants";
import { goBack, navigate } from "@/navigation/NavigationUtil";
import LottieView from "lottie-react-native";
import { useAppDispatch } from "@/store/reduxHook";
import { clearCart } from "../cart/api/slice";
import type { PaymentSuccessScreenProps } from "@/navigation/types";

const PaymentSuccess = ({ route }: PaymentSuccessScreenProps) => {
    const orderDetails = route.params;

    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(clearCart());
        const tiemoutId = setTimeout(() => {
            goBack();
            navigate("MainNavigator", {
                screen: "Account",
                params: { isRefresh: true },
            });
        }, 4000);

        return () => clearTimeout(tiemoutId);
    }, []);

    return (
        <View style={styles.container}>
            <LottieView
                source={require("@/assets/animations/confirm.json")}
                autoPlay
                duration={2000}
                loop={false}
                speed={1}
                style={styles.lottieView}
                enableMergePathsAndroidForKitKatAndAbove
                hardwareAccelerationAndroid
            />
            <Text style={styles.orderPlacedText}>
                Order Placed - ${orderDetails?.price}
            </Text>
            <View style={styles.deliveryContainer}>
                <Text style={styles.deliveryText}>Delivery To Home</Text>
                <Text style={styles.addressText}>{orderDetails?.address}</Text>
            </View>
        </View>
    );
};

export default PaymentSuccess;

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
    },
    lottieView: {
        width: screenWidth * 0.6,
        height: 150,
    },
    orderPlacedText: {
        opacity: 0.4,
        textAlign: "center",
    },
    deliveryContainer: {
        borderBottomWidth: 2,
        paddingBottom: 4,
        marginBottom: 5,
        borderColor: Colors.active,
    },
    deliveryText: {
        marginTop: 15,
        borderColor: Colors.active,
        textAlign: "center",
    },
    addressText: { opacity: 0.8, textAlign: "center" },
});

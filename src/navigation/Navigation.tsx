import Splash from "@/modules/onboard";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { navigationRef } from "./NavigationUtil";
import MainNavigator from "./MainNavigator";
import Products from "@/modules/products";
import PaymentSuccess from "@/modules/payment_success";
import type { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator
                screenOptions={{ headerShown: false }}
                initialRouteName="Splash"
            >
                <Stack.Screen name="Splash" component={Splash} />
                <Stack.Screen name="MainNavigator" component={MainNavigator} />
                <Stack.Screen name="Products" component={Products} />
                <Stack.Screen
                    name="PaymentSuccess"
                    component={PaymentSuccess}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default Navigation;

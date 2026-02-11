import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "@/modules/home";
import { Colors } from "@/utils/Constants";
import { Platform } from "react-native";
import Categories from "@/modules/categories";
import Cart from "@/modules/cart";
import Account from "@/modules/account";
import { AccountIcon, CartIcon, CategoriesIcon, HomeIcon } from "./TabIcons";

const Tab = createBottomTabNavigator();

const MainNavigator = () => {
    const count = 2;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarHideOnKeyboard: true,
                tabBarActiveTintColor: Colors.active,
                lazy: true,
                tabBarStyle: {
                    ...Platform.select({
                        ios: { paddingTop: 10 },
                    }),
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={Home}
                options={{ tabBarIcon: HomeIcon }}
            />
            <Tab.Screen
                name="Categories"
                component={Categories}
                options={{ tabBarIcon: CategoriesIcon }}
            />
            <Tab.Screen
                name="Account"
                component={Account}
                options={{ tabBarIcon: AccountIcon }}
            />
            <Tab.Screen
                name="Cart"
                component={Cart}
                options={{
                    tabBarIcon: CartIcon,
                    tabBarBadge: count > 0 ? count : undefined,
                }}
            />
        </Tab.Navigator>
    );
};

export default MainNavigator;

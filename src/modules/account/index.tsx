import { View, Text, Image, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { useAppSelector } from "@/store/reduxHook";
import { getOrderByUserId } from "./api/api";
import CustomSafeAreaView from "@/components/atoms/CustomSafeAreaView";
import { orderStyles } from "@/styles/orderStyles";
import { FlatList } from "react-native-gesture-handler";
import { formatDate } from "@/utils/Constants";
import LoginModal from "./molecules/LoginModal";
import { Order, User, OrderItem } from "@/types/models";
import type { AccountTabScreenProps } from "@/navigation/types";

const Account = ({ route }: AccountTabScreenProps) => {
    const item = route?.params;
    const user = useAppSelector((state) => state.account.user) as User | null;
    const [isVisible, setIsVisible] = useState(false);
    const [orders, setOrders] = useState<Order[]>([]);

    const fetchOrder = async () => {
        const data = await getOrderByUserId(user?._id!);
        if (data) {
            setOrders(data);
        }
    };

    useEffect(() => {
        if (user) {
            fetchOrder();
        } else {
            setOrders([]);
        }
    }, [user]);

    useEffect(() => {
        if (item?.isRefresh && user) {
            fetchOrder();
        }
    }, [item]);

    const renderItem = ({ item }: { item: OrderItem }) => (
        <View style={orderStyles.orderContainer}>
            <Image
                source={{ uri: item?.product?.image_uri }}
                style={orderStyles.image}
            />
            <View style={orderStyles.orderDetails}>
                <Text
                    style={orderStyles.itemName}
                >{`${item.quantity}x ${item?.product?.name}`}</Text>
                <Text style={orderStyles.price}>${item?.product.price}</Text>
            </View>
        </View>
    );

    return (
        <>
            <CustomSafeAreaView>
                <View style={orderStyles.container}>
                    <Text style={orderStyles.heading}>
                        {user ? user?.phone : "Account"}
                    </Text>
                    <View style={orderStyles.flexRow}>
                        <Text style={orderStyles.subHeading}>
                            {user ?
                                user?.address
                            :   "Log in to get exclusive offers"}
                        </Text>
                        <TouchableOpacity
                            style={orderStyles.btn}
                            onPress={() => setIsVisible(true)}
                        >
                            <Text style={orderStyles.btnText}>
                                {user ? "Update" : "Login"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={orderStyles.listContainer}>
                    <Text style={orderStyles.heading}>Your Orders</Text>
                    <FlatList
                        data={orders}
                        keyExtractor={(item) => item._id.toString()}
                        renderItem={({ item }) => (
                            <View style={orderStyles.order}>
                                <FlatList
                                    data={item?.items}
                                    keyExtractor={(item, index) =>
                                        index.toString()
                                    }
                                    renderItem={renderItem}
                                    scrollEnabled={false}
                                />
                                <Text style={orderStyles.address}>
                                    {item?.address}
                                </Text>
                                <Text style={orderStyles.deliveryDate}>
                                    Delivery by:{" "}
                                    {formatDate(item?.deliveryDate)}
                                </Text>
                                <View style={orderStyles.statusContainer}>
                                    <Text style={orderStyles.statusText}>
                                        {item?.status}
                                    </Text>
                                </View>
                            </View>
                        )}
                        ListEmptyComponent={
                            <View>
                                <Text style={orderStyles.emptyText}>
                                    {!user ?
                                        "LOGIN TO PLACE YOUR ORDERS"
                                    :   "THERE ARE NO NEW ORDERS"}
                                </Text>
                            </View>
                        }
                    />
                </View>
            </CustomSafeAreaView>
            <LoginModal
                visible={isVisible}
                onClose={() => setIsVisible(false)}
            />
        </>
    );
};

export default Account;

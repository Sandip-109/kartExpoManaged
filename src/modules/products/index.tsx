import { FlatList, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { getProductsByCategory } from "./api/getProducts";
import { screenHeight } from "@/utils/Constants";
import { RFValue } from "react-native-responsive-fontsize";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import SearchBar from "./atoms/SearchBar";
import ProductItem from "./atoms/ProductItem";
import { useAppSelector } from "@/store/reduxHook";
import { selectTotalItemsInCart } from "../cart/api/slice";
import { Product } from "@/types/models";
import type { ProductsScreenProps } from "@/navigation/types";

const Products = ({ route }: ProductsScreenProps) => {
    const category = route.params;
    const [products, setProducts] = useState<Product[]>([]);

    const count = useAppSelector(selectTotalItemsInCart);

    const fetchProducts = async () => {
        const data = await getProductsByCategory(category.id);
        setProducts(data);
    };

    useEffect(() => {
        if (category?.id) {
            fetchProducts();
        }
    }, [category?.id]);

    const renderItem = ({ item, index }: { item: Product; index: number }) => {
        const isOdd = index % 2 !== 0;
        return <ProductItem isOdd={isOdd} item={item} />;
    };

    return (
        <View style={{ paddingTop: useSafeAreaInsets().top }}>
            <SearchBar cartLength={count} />

            <FlatList
                bounces={false}
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item._id.toString()}
                numColumns={2}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            Oops! No items in this category
                        </Text>
                    </View>
                }
                contentContainerStyle={styles.listContainer}
            />
        </View>
    );
};

export default Products;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#E0E0E0",
    },
    listContainer: {
        paddingBottom: 30,
        backgroundColor: "#FFF",
    },
    emptyContainer: {
        height: screenHeight - 80,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    emptyText: {
        fontSize: RFValue(14),
        color: "#666",
        marginBottom: 16,
    },
});

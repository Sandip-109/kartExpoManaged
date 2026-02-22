import {
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import React from "react";
import { screenWidth } from "@/utils/Constants";
import { RFValue } from "react-native-responsive-fontsize";
import { navigate } from "@/navigation/NavigationUtil";

interface HorizontalListData {
    title: string;
    data: { id: string; image_uri: string }[];
}

const HorizontalList = ({ data }: { data: HorizontalListData }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.textStyle}>{data?.title}</Text>
            <FlatList
                data={data?.data}
                keyExtractor={(item) => item.id}
                horizontal
                style={{ paddingHorizontal: 15 }}
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() =>
                            navigate("MainNavigator", {
                                screen: "Categories",
                            })
                        }
                    >
                        <Image
                            source={{ uri: item?.image_uri }}
                            style={styles.image}
                        />
                    </Pressable>
                )}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    );
};

export default HorizontalList;

const styles = StyleSheet.create({
    container: { paddingBottom: 15 },
    image: {
        width: screenWidth * 0.4,
        height: screenWidth * 0.6,
        marginRight: 15,
        resizeMode: "contain",
        overflow: "hidden",
    },
    textStyle: {
        fontSize: RFValue(14),
        fontWeight: "800",
        margin: 19,
    },
});

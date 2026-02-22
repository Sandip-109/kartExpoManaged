import { Image, Pressable, StyleSheet, View } from "react-native";
import { useState } from "react";
import { screenWidth } from "@/utils/Constants";
import Carousel from "react-native-reanimated-carousel";
import FlimSlip from "../molecules/FlimSlip";
import Dots from "../atoms/Dots";
import { useSharedValue } from "react-native-reanimated";

interface AdCarouselData {
    data: { image_uri: any }[];
}

const AdCarousel = ({ data }: { data: AdCarouselData }) => {
    const [active, setActive] = useState(0);

    const baseOptions = {
        vertical: false,
        width: screenWidth,
        height: screenWidth * 0.8,
    };

    return (
        <View>
            <FlimSlip />
            <Carousel
                {...baseOptions}
                loop
                pagingEnabled
                snapEnabled
                autoPlay
                autoPlayInterval={3500}
                onSnapToItem={(index) => setActive(index)}
                data={data.data}
                renderItem={({ item }: { item: { image_uri: any } }) => (
                    <Pressable style={styles.imageContainer}>
                        <Image
                            source={
                                typeof item?.image_uri === "string" ?
                                    { uri: item.image_uri }
                                :   item?.image_uri
                            }
                            style={styles.img}
                        />
                    </Pressable>
                )}
            />
            {active != null && (
                <View style={styles.dots}>
                    {data?.data?.map(
                        (item: { image_uri: any }, index: number) => {
                            return (
                                <Dots
                                    active={active}
                                    index={index}
                                    key={index}
                                />
                            );
                        },
                    )}
                </View>
            )}
        </View>
    );
};

export default AdCarousel;

const styles = StyleSheet.create({
    dots: {
        flexDirection: "row",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
    },
    imageContainer: {
        width: "100%",
        height: "100%",
    },
    img: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
});

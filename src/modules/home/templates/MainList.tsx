import {
    ActivityIndicator,
    FlatList,
    NativeScrollEvent,
    NativeSyntheticEvent,
    Platform,
    RefreshControl,
    StyleSheet,
} from "react-native";
import { dynamicDashboardData as fullData } from "@/utils/db";
import { useRef, useState } from "react";
import AdCarousel from "../organisms/AdCarousel";
import Categories from "../organisms/Categories";
import Sponsors from "../organisms/Sponsors";
import VerticalList from "../organisms/VerticalList";
import HorizontalList from "../organisms/HorizontalList";
import AnimatedHorizontalList from "../organisms/AnimatedHorizontalList";
import { SharedValue } from "react-native-reanimated";

const sectionComponents: { [key: string]: React.ComponentType<any> } = {
    ad_carousal: AdCarousel,
    categories: Categories,
    sponser: Sponsors,
    vertical_list: VerticalList,
    horizontal_list: HorizontalList,
    animated_horizontal_list: AnimatedHorizontalList,
};

type MainListProps = {
    scrollYGlobal: SharedValue<number>;
    headerHeight: number;
};

const PAGE_SIZE = 4;

const MainList = ({ scrollYGlobal, headerHeight }: MainListProps) => {
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [data, setData] = useState(fullData.slice(0, PAGE_SIZE));
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const prevScrollY = useRef(0);
    const flatListRef = useRef<FlatList>(null);

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const currentScrollY = event.nativeEvent.contentOffset.y;
        scrollYGlobal.value = currentScrollY;
        prevScrollY.current = currentScrollY;
    };

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setCurrentPage(1);
            setData(fullData.slice(0, PAGE_SIZE));
            setIsRefreshing(false);
        }, 3000);
    };

    const handleLoadMore = () => {
        if (isLoadingMore) return;
        if (data.length >= fullData.length) return;

        setIsLoadingMore(true);
        setTimeout(() => {
            const nextPage = currentPage + 1;
            const newItems = fullData.slice(0, nextPage * PAGE_SIZE);
            setData(newItems);
            setCurrentPage(nextPage);
            setIsLoadingMore(false);
        }, 4000);
    };

    const renderItem = ({
        item,
    }: {
        item: { type: string; [key: string]: any };
    }) => {
        const SectionComponent = sectionComponents[item.type];
        return SectionComponent ? <SectionComponent data={item} /> : null;
    };

    return (
        <FlatList
            ref={flatListRef}
            data={data}
            refreshControl={
                <RefreshControl
                    refreshing={isRefreshing}
                    onRefresh={handleRefresh}
                />
            }
            overScrollMode="always"
            onScroll={handleScroll}
            scrollEventThrottle={16}
            renderItem={renderItem}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            nestedScrollEnabled
            contentContainerStyle={{
                paddingTop: headerHeight,
                paddingBottom: Platform.OS === "android" ? 200 : 300,
            }}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            ListFooterComponent={
                isLoadingMore ?
                    <ActivityIndicator
                        size="small"
                        color="#888"
                        style={{ alignSelf: "center", margin: 15 }}
                    />
                :   null
            }
        />
    );
};

export default MainList;

const styles = StyleSheet.create({});

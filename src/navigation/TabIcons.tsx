import Icon from "@/components/atoms/Icon";
import { Image } from "react-native";

interface TabIconsProps {
    focused: boolean;
    color: string;
    size: number;
}

export const HomeIcon = ({ focused, color, size }: TabIconsProps) => {
    return (
        <Icon
            name={focused ? "home" : "home-outline"}
            size={size}
            color={color}
            iconFamily="Ionicons"
        />
    );
};

export const CategoriesIcon = ({ focused, color, size }: TabIconsProps) => {
    return (
        <Icon
            name={focused ? "grid" : "grid-outline"}
            size={size}
            color={color}
            iconFamily="Ionicons"
        />
    );
};

export const CartIcon = ({ focused, color, size }: TabIconsProps) => {
    return (
        <Icon
            name={focused ? "cart" : "cart-outline"}
            size={size}
            color={color}
            iconFamily="MaterialCommunityIcons"
        />
    );
};

export const AccountIcon = ({ focused, color, size }: TabIconsProps) => {
    return (
        <Icon
            name={focused ? "person" : "person-outline"}
            size={size}
            color={color}
            iconFamily="Ionicons"
        />
    );
};

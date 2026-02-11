import { View, Text } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

interface IconProps {
    color?: string;
    size?: number;
    name: string;
    iconFamily?: "Ionicons" | "MaterialCommunityIcons" | "MaterialIcons";
}

const Icon = ({ name, size, color, iconFamily }: IconProps) => {
    return (
        <>
            {iconFamily === "Ionicons" ?
                <Ionicons name={name as any} size={size} color={color} />
            : iconFamily === "MaterialCommunityIcons" ?
                <MaterialCommunityIcons
                    name={name as any}
                    size={size}
                    color={color}
                />
            :   <MaterialIcons name={name as any} size={size} color={color} />}
        </>
    );
};

export default Icon;

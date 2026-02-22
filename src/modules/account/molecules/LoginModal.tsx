import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/reduxHook";
import { loginOrSignup } from "../api/api";
import { setData } from "../api/slice";
import { navigate } from "@/navigation/NavigationUtil";
import { clearCart } from "@/modules/cart/api/slice";
import { modalStyles } from "@/styles/modalStyles";
import { TouchableWithoutFeedback } from "react-native";
import Icon from "@/components/atoms/Icon";
import { Colors } from "@/utils/Constants";

type LoginModalProps = {
    visible: boolean;
    onClose: () => void;
};

const LoginModal = ({ visible, onClose }: LoginModalProps) => {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.account.user) as any;
    const [number, setNumber] = useState("");
    const [address, setAddress] = useState("");

    const handleLogin = async () => {
        const data = await loginOrSignup(number, address);
        console.log({ data });
        if (data) {
            dispatch(setData(data));
            onClose();
        } else {
            Alert.alert("There was an error");
        }
    };

    useEffect(() => {
        if (user?.phone) {
            setNumber(user?.phone);
            setAddress(user?.address);
        }
    }, [user]);

    const handleLogout = () => {
        onClose();
        navigate("MainNavigator", { screen: "Home" });
        setAddress("");
        setNumber("");
        dispatch(clearCart());
        dispatch(setData(null));
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={modalStyles.modalContainer}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                        style={modalStyles.keyboardAvoidingView}
                    >
                        <ScrollView
                            contentContainerStyle={
                                modalStyles.scrollViewContent
                            }
                        >
                            <View style={modalStyles.modalContent}>
                                <TouchableOpacity
                                    style={modalStyles.closeIcon}
                                    onPress={onClose}
                                >
                                    <Icon size={20} color="#fff" name="close" />
                                </TouchableOpacity>
                                <Text style={modalStyles.title}>
                                    Login in for the best experience
                                </Text>
                                <Text style={modalStyles.subTitle}>
                                    Enter your phone number to proceed
                                </Text>
                                <TextInput
                                    style={modalStyles.input}
                                    placeholder="Enter your number"
                                    value={number}
                                    maxLength={10}
                                    onChangeText={setNumber}
                                    keyboardType="number-pad"
                                    placeholderTextColor={"#ccc"}
                                />
                                <TextInput
                                    style={modalStyles.textareainput}
                                    placeholder="Enter your address here"
                                    value={address}
                                    textAlignVertical="top"
                                    onChangeText={setAddress}
                                    multiline
                                    placeholderTextColor={"#ccc"}
                                />
                                <View style={modalStyles.buttonContainer}>
                                    <TouchableOpacity
                                        style={modalStyles.button}
                                        onPress={handleLogin}
                                    >
                                        <Text style={modalStyles.buttonText}>
                                            {!user ? "Login" : "Save"}
                                        </Text>
                                    </TouchableOpacity>

                                    {user && (
                                        <TouchableOpacity
                                            onPress={handleLogout}
                                            style={[
                                                modalStyles.button,
                                                {
                                                    backgroundColor:
                                                        "transparent",
                                                    borderColor: Colors.active,
                                                    borderWidth: 1,
                                                },
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    modalStyles.buttonText,
                                                    { color: Colors.active },
                                                ]}
                                            >
                                                Logout
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </View>
                        </ScrollView>
                    </KeyboardAvoidingView>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

export default LoginModal;

const styles = StyleSheet.create({});

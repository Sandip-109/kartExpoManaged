import { navigate } from "@/navigation/NavigationUtil";
import { BASE_URL } from "@/store/config";
import axios from "axios";
import { NativeModules } from "react-native";
import RazorpayCheckout from "react-native-razorpay";
import { CartItem } from "./slice";

const isRazorpayAvailable = !!NativeModules.RNRazorpayCheckout;

export const createTransaction = async (amount: number, userId: string) => {
    try {
        const response = await axios.post(`${BASE_URL}/order/transaction`, {
            userId,
            amount: amount * 100,
        });
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export const createOrder = async (
    key: string,
    amount: number,
    order_id: string,
    cart: CartItem[],
    userId: string,
    address: string,
) => {
    try {
        if (!isRazorpayAvailable) {
            return {
                type: "error",
                message:
                    "Razorpay is not available. Please use a development build instead of Expo Go.",
            };
        }

        let options = {
            description: "Ecommerce Shopping",
            image: "https://i.postimg.cc/ZRCCXLgg/temp-Imagef-Coi-ZY.avif",
            currency: "INR",
            key,
            amount,
            name: "Kart",
            order_id,
            theme: { color: "#53a20e" },
        };

        try {
            const data = await RazorpayCheckout.open(options);
            const today = new Date();
            const sevenDaysFromNow = new Date();
            sevenDaysFromNow.setDate(today.getDate() + 7);

            await axios.post(`${BASE_URL}/order`, {
                razorpay_order_id: order_id,
                razorpay_payment_id: data?.razorpay_payment_id,
                razorpay_signature: data?.razorpay_signature,
                userId,
                cartItems: cart,
                deliveryDate: sevenDaysFromNow,
                address,
            });
            navigate("PaymentSuccess", { price: amount / 100, address });
        } catch (error: unknown) {
            console.log(error);
            if (error instanceof Error) {
                return {
                    type: "error",
                    message: "Payment failed",
                };
            }
            return {
                type: "error",
                message: "Payment failed",
            };
        }
    } catch (error) {
        console.error("Error creating order", error);
        return { type: "error", message: "Error" };
    }
};

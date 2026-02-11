import { StyleSheet } from "react-native";
import Navigation from "@/navigation/Navigation";
import { Provider } from "react-redux";
import { store } from "@/store/store";

export default function App() {
    return (
        <Provider store={store}>
            <Navigation />
        </Provider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
    },
});

import type { NavigatorScreenParams } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

// ── Bottom Tab Navigator ──────────────────────────────
export type TabParamList = {
  Home: undefined;
  Categories: undefined;
  Account: { isRefresh?: boolean } | undefined;
  Cart: undefined;
};

// ── Root Stack Navigator ──────────────────────────────
export type RootStackParamList = {
  Splash: undefined;
  MainNavigator: NavigatorScreenParams<TabParamList> | undefined;
  Products: { id: string; name: string };
  PaymentSuccess: { price: number; address: string };
  ARViewer: { uri: string };
};

// ── Screen Props shortcuts ────────────────────────────
// Root Stack screens
export type SplashScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "Splash"
>;
export type MainNavigatorScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "MainNavigator"
>;
export type ProductsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "Products"
>;
export type PaymentSuccessScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "PaymentSuccess"
>;

// Tab screens
export type HomeTabScreenProps = BottomTabScreenProps<TabParamList, "Home">;
export type CategoriesTabScreenProps = BottomTabScreenProps<
  TabParamList,
  "Categories"
>;
export type AccountTabScreenProps = BottomTabScreenProps<
  TabParamList,
  "Account"
>;
export type CartTabScreenProps = BottomTabScreenProps<TabParamList, "Cart">;

// ── Global declaration for useNavigation / useRoute ───
declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}

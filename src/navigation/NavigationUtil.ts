import {
    createNavigationContainerRef,
    CommonActions,
    StackActions,
} from "@react-navigation/native";
import type { RootStackParamList } from "./types";

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const navigate = <T extends keyof RootStackParamList>(
    routeName: T,
    ...args: RootStackParamList[T] extends undefined ?
        [params?: RootStackParamList[T]]
    :   [params: RootStackParamList[T]]
) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(
            CommonActions.navigate(routeName as string, args[0]),
        );
    }
};

export const replace = <T extends keyof RootStackParamList>(
    routeName: T,
    ...args: RootStackParamList[T] extends undefined ?
        [params?: RootStackParamList[T]]
    :   [params: RootStackParamList[T]]
) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(
            StackActions.replace(routeName as string, args[0]),
        );
    }
};

export const resetAndNavigate = <T extends keyof RootStackParamList>(
    routeName: T,
    ...args: RootStackParamList[T] extends undefined ?
        [params?: RootStackParamList[T]]
    :   [params: RootStackParamList[T]]
) => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: routeName as string, params: args[0] }],
            }),
        );
    }
};

export const goBack = () => {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(CommonActions.goBack());
    }
};

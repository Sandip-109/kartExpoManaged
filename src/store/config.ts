import { Platform } from "react-native";

export const BASE_URL =
    Platform.OS == "android" ?
        "http://10.156.237.73:3000"
    :   "http://localhost:3000";

// for real device use network ip address: http://10.206.237.73:3000

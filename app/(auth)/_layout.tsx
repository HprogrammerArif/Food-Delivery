import { images } from "@/constants";
import useAuthStore from "@/store/auth.store";
import { Redirect, Slot } from "expo-router";
import {
  Dimensions,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";

export default function AuthLayout() {
 const { isAuthenticated } = useAuthStore();

    if(isAuthenticated) return <Redirect href="/" />

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="bg-white h-full"
        keyboardShouldPersistTaps="handled"
      >
        <View
          className="w-full relative overflow-visible"
          style={{ height: Dimensions.get("screen").height / 2.25 }}
        >
          <ImageBackground
            source={images.loginGraphic}
            className="size-full rounded-b-lg"
            resizeMode="stretch"
          />
   <Image 
  source={images.logo} 
  className="self-center size-48 absolute -bottom-16 z-10 left-1/2 -translate-x-1/2" 
/>
{/* <Image
  source={images.logo}
  style={{
    position: 'absolute',
    bottom: -50, // roughly -16 in tailwind (16 * 4)
    alignSelf: 'center',
    zIndex: 10,
    width: 192,
    height: 192,
  }}
  resizeMode="contain"
/> */}
        </View>
        <Slot />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

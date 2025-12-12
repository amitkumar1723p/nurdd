import React, { useEffect, useState } from "react";
import { Provider, useDispatch } from "react-redux";
import { store } from "./src/store/index";
import AppNavigator from "./src/navigation/AppNavigator";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { rehydrateAuth } from "./src/store/authSlice";
import NetInfo from "@react-native-community/netinfo";
import NoInternetScreen from "./src/screens/NoInternetScreen";

function Root() {
  const dispatch = useDispatch();
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    dispatch(rehydrateAuth()); // ⭐ token load

    const unsubscribe = NetInfo.addEventListener(state => {
      const connected =
        state.isConnected && state.isInternetReachable !== false;

      setIsConnected(connected);
    });

    return () => unsubscribe();
  }, [dispatch]);

  // ❌ Internet off → block app
  if (!isConnected) {
    return <NoInternetScreen />;
  }

  // ✅ Internet on → normal app
  return <AppNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <Root />
      </SafeAreaProvider>
    </Provider>
  );
}

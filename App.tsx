import './src/global.css';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/store';
import AppNavigator from './src/navigation';
import { theme } from './src/theme';
import { cssInterop } from "nativewind";
import LinearGradient from "react-native-linear-gradient";

cssInterop(LinearGradient, {
  className: {
    target: "style",
  },
});

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;

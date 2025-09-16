import React from "react";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createStore, combineReducers } from "redux";
import { Provider } from "react-redux";
import MainReducer from "./src/store-redux/reducers/reducers";
import HelloScreen from "./src/screens/HelloScreen";
import LoginScreen from "./src/screens/LoginScreen";
import EnterSmsScreen from "./src/screens/EnterSmsScreen";
import OnBoardingScreen from "./src/screens/OnBoardingScreen";
import ActivityScreen from "./src/screens/ActivityScreen";
import TabsScreen from "./src/screens/TabsScreen";
import CardScreen from "./src/screens/CardScreen";
import ReviewsScreen from "./src/screens/ReviewsScreen";
import NewReviewScreen from "./src/screens/NewReviewScreen";
import FilterScreen from "./src/screens/FilterScreen";
import SelectCityScreen from "./src/screens/SelectCityScreen";
import SearchScreen from "./src/screens/SearchScreen";
import AccountNameScreen from "./src/screens/AccountNameScreen";
import LoginViaScreen from "./src/screens/LoginViaScreen";
import ServiceScreen from "./src/screens/ServiceScreen";
import PlacePreloaderScreen from "./src/screens/PlacePreloaderScreen";
import Contact from "./src/screens/Contact";
import { BASE_HOST } from "./src/helpers/Api";

const rootReducer = combineReducers({
  main: MainReducer,
});
const store = createStore(rootReducer);

const CardStack = createStackNavigator();
const CardNavigation = (props) => {
  return (
    <CardStack.Navigator screenOptions={{ headerShown: false }}>
      <CardStack.Screen
        name="CardScreen"
        component={CardScreen}
        initialParams={props.route.params}
      />
      <CardStack.Screen name="ServiceScreen" component={ServiceScreen} />
      <CardStack.Screen name="ReviewsScreen" component={ReviewsScreen} />
      <CardStack.Screen name="NewReviewScreen" component={NewReviewScreen} />
    </CardStack.Navigator>
  );
};

const SearchStack = createStackNavigator();
const SearchNavigation = () => {
  return (
    <SearchStack.Navigator screenOptions={{ headerShown: false }}>
      <SearchStack.Screen name="SearchScreen" component={SearchScreen} />
      <FilterStack.Screen name="FilterScreen" component={FilterScreen} />
      <FilterStack.Screen
        name="SelectCityScreen"
        component={SelectCityScreen}
      />
    </SearchStack.Navigator>
  );
};

const FilterStack = createStackNavigator();
const FilterNavigation = () => {
  return (
    <FilterStack.Navigator screenOptions={{ headerShown: false }}>
      <FilterStack.Screen name="FilterScreen" component={FilterScreen} />
      <FilterStack.Screen
        name="SelectCityScreen"
        component={SelectCityScreen}
      />
    </FilterStack.Navigator>
  );
};

const LoginModalStack = createStackNavigator();
const LoginModalNavigation = () => {
  return (
    <LoginModalStack.Navigator screenOptions={{ headerShown: false }}>
      <LoginModalStack.Screen
        name="LoginScreen"
        component={LoginScreen}
        initialParams={{ isModal: true }}
      />
    </LoginModalStack.Navigator>
  );
};

const TabsStack = createStackNavigator();
const TabsNavigation = () => {
  return (
    <TabsStack.Navigator
      presentation="modal"
      screenOptions={{ headerShown: false }}
    >
      <TabsStack.Screen name="TabsScreen2" component={TabsScreen} />
      <TabsStack.Screen name="CardScreen" component={CardNavigation} />
      <TabsStack.Screen name="FilterScreen" component={FilterNavigation} />
      <TabsStack.Screen name="SearchScreen" component={SearchNavigation} />
      <TabsStack.Screen name="SelectCityScreen" component={SelectCityScreen} />
      <TabsStack.Screen
        name="LoginModalScreen"
        component={LoginModalNavigation}
      />
    </TabsStack.Navigator>
  );
};

const Stack = createStackNavigator();
const App = () => {
  const config = {
    screens: {
      PlacePreloaderScreen: {
        path: "places/:id",
        parse: {
          id: (id) => id,
        },
      },
    },
  };
  const universalLink = `https://${BASE_HOST}`;
  return (
    <Provider store={store}>
      <NavigationContainer
        linking={{
          prefixes: ["app://app", universalLink],
          config,
        }}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="HelloScreen" component={HelloScreen} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen name="EnterSmsScreen" component={EnterSmsScreen} />
          <Stack.Screen name="OnBoardingScreen" component={OnBoardingScreen} />
          <Stack.Screen name="ActivityScreen" component={ActivityScreen} />
          <Stack.Screen name="TabsScreen" component={TabsNavigation} />
          <Stack.Screen
            name="AccountNameScreen"
            component={AccountNameScreen}
          />
          <Stack.Screen name="SelectCityScreen" component={SelectCityScreen} />
          <Stack.Screen name="LoginViaScreen" component={LoginViaScreen} />
          <Stack.Screen name="Contact" component={Contact} />
          <Stack.Screen
            name="PlacePreloaderScreen"
            component={PlacePreloaderScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default App;

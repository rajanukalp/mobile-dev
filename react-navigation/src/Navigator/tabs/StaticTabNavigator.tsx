// Static & Dynamic Navigator.

// import * as React from "react";
// import DynamicStackNavigaor from "./src/Navigator/stack/DynamicStackNavigator";
// import StaticStackNavigator from "./src/Navigator/stack/StaticStackNavigator";

// export default function App() {
//   return <StaticStackNavigator />;

// }

// Static and Dynamic Tabs

import {
  createBottomTabNavigator,
  createBottomTabScreen,
} from "@react-navigation/bottom-tabs";
import { Button } from "@react-navigation/elements";
import {
  createStaticNavigation,
  useNavigation,
} from "@react-navigation/native";
import * as React from "react";
import { Text, View } from "react-native";
import DynamicTabNavigator from "./src/Navigator/tabs/DynamicTabNavigator";


function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Home Screen</Text>
      <Button onPress={() => navigation.navigate("Profile")}>
        Go to Profile
      </Button>
    </View>
  );
}

function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Profile Screen</Text>
      <Button onPress={() => navigation.navigate("Home")}>Go to Home</Button>
    </View>
  );
}

const MyTabs = createBottomTabNavigator({
  screens: {
    Home: createBottomTabScreen({
      screen: HomeScreen,
    }),
    Profile: createBottomTabScreen({
      screen: ProfileScreen,
    }),
  },
});

const Navigation = createStaticNavigation(MyTabs);

export default function StaticTabNavigator() {
  return <Navigation />;
}

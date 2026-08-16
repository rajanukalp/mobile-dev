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
import StaticTabNavigator from "./src/Navigator/tabs/StaticTabNavigator";
import StaticDrawer from "./src/Navigator/drawer/StaticDrawer";
import DynamicDrawer from "./src/Navigator/drawer/DynamicDrawer";
import StaticTopTabs from "./src/Navigator/tabs/StaticTopTabs";
import DynamicTopTabs from "./src/Navigator/tabs/DynamicTopTabs";



export default function App() {
  return <DynamicTopTabs />;
}

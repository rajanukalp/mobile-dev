import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Button } from "@react-navigation/elements";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Text, View } from "react-native";
import AboutScreen from "../../screens/AboutScreen";
import ProfileScreeen from "../../screens/ProfileScreeen";

// function HomeScreen() {
//   const navigation = useNavigation();
//   return (
//     <View>
//       <Text>HomeScreen</Text>
//       <Button onPressIn={() => navigation.navigate("")}>
//         Go to Search Screen
//       </Button>
//     </View>
//   );
// }

function SearchScreen() {
  const navigation = useNavigation();
  return (
    <View>
      <Text>Search Screen</Text>
      <Button onPress={() => navigation.navigate("Chat")}>
        GO to Chat Screen
      </Button>
    </View>
  );
}

function ChatScreen() {
  const navigation = useNavigation();
  return (
    <View>
      <Text>Chat Screen</Text>
      <Button onPress={() => navigation.navigate("Home")}>
        Go to Home Screen
      </Button>
    </View>
  );
}

const HomeStack = createNativeStackNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen name="Home" component={ProfileScreeen} />
      <HomeStack.Screen name="About" component={AboutScreen} />
    </HomeStack.Navigator>
  );
}

const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Chat"
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: "orange",
        tabBarInactiveTintColor: "grey",
        tabBarIcon: ({ focused, color, size }) => {
          const icon =
            route.name === "Home"
              ? focused
                ? "home"
                : "home-outline"
              : route.name === "Search"
                ? focused
                  ? "search"
                  : "search-outline"
                : focused
                  ? "chatbubble"
                  : "chatbubble-outline";

          return <Ionicons name={icon} size={size} color={color} />;
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackScreen}
        options={{
          title: "Dashboard", // use to display on the top
          tabBarLabel: "Home",
        }}
      />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{ tabBarBadge: 4 }}
      />
    </Tab.Navigator>
  );
}

export default function DynamicTabNavigator() {
  return (
    <NavigationContainer>
      <MyTabs />
    </NavigationContainer>
  );
}

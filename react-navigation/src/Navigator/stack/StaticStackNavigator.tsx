import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AboutScreen from "../../screens/AboutScreen";
import DetailsScreen from "../../screens/DetailsScreen";
import HomeScreen from "../../screens/HomeScreen";
import ProfileScreeen from "../../screens/ProfileScreeen";

const Stack = createNativeStackNavigator({
  screens: {
    Home: {
      screen: HomeScreen,
      options: {
        title: "Dashboard",
        headerStyle: {
          backgroundColor: "#edc824",
        },
        headerTintColor: "white",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 30,
        },
        headerTitleAlign: "center",
      },
    },
    Details: DetailsScreen,
    Profile: ProfileScreeen,
    About: AboutScreen,
  },
});

const Navigation = createStaticNavigation(Stack);

export default function StaticStackNavigator() {
  return <Navigation />;
}

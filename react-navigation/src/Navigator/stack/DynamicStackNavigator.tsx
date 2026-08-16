import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../../screens/HomeScreen";
import DetailsScreen from "../../screens/DetailsScreen";


const Stack = createNativeStackNavigator();

function MyStack(){
  return(
   
    <Stack.Navigator screenOptions={{
        headerStyle:{
          backgroundColor:"#373634"
        },
        headerTintColor:"white",
        headerTitleStyle:{
          fontWeight:"bold",
          fontSize: 30,
        },
        headerTitleAlign:"center"
    }}>
      <Stack.Screen name='Home' component={HomeScreen } options={{
        title:"Dashboard",
        headerStyle:{
          backgroundColor:"#edc824"
        },
        headerTintColor:"white",
        headerTitleStyle:{
          fontWeight:"bold",
          fontSize: 30,
        },
        headerTitleAlign:"center",
        animation:"slide_from_bottom"
      }
      }/>
      <Stack.Screen name='Details' component={DetailsScreen} />
    </Stack.Navigator>
   
  )
}


export default function DynamicStackNavigator(){
  return(
    <NavigationContainer>
      <MyStack/>
    </NavigationContainer>
  )
}

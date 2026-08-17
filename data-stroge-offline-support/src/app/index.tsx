import { Text, View, StyleSheet, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [data, setData] = useState("");

  const myObj = {
    name: "Anukalp",
    Age: 25,
    learning: "Expo",
  };

  //setItem

  const saveData = async () => {
    await AsyncStorage.setItem("user", JSON.stringify(myObj)); // get data from the object //"Anukalp" // normal value
  };

  //getItem

  const getData = async () => {
    const value = await AsyncStorage.getItem("user");
    setData(value!);
  };

  //removeItem

  const removeData = async () => {
    await AsyncStorage.removeItem("user");
  };

  //to clear all data

  const clearData = async () => {
    await AsyncStorage.clear();
    setData("");
  };

  // get all keys

  const getAllKeys = async () => {
    const keys = await AsyncStorage.getAllKeys();
    console.log(keys);
  };

  //savemultiple data

  const saveMultiple = async () => {
    await AsyncStorage.multiSet([
      ["name", "Code Spinnet"],
      ["role", "Developer"],
    ]);
  };

  //getmultiple data

  const getmultiple = async () => {
    const values = await AsyncStorage.multiGet(["name", "role"]);
    console.log(values);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        // alignItems:"center",
        justifyContent: "center",
        gap: 8,
      }}
    >
      <Button title="Save Data" onPress={saveData} />
      <Button title="Get Data" onPress={getData} />
      <Button title="Remove Data" onPress={removeData} />
      <Button title="Clear All Data" onPress={clearData} />
      <Button title="Get All Data" onPress={getAllKeys} />
      <Button title="Save Multi Data" onPress={saveMultiple} />
      <Button title="Get Multi Data" onPress={getmultiple} />

      <View
        style={{
          marginTop: 20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          Output:
        </Text>
        <Text>{data}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

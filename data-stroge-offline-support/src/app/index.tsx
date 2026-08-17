import { Button, StyleSheet, Text, View } from "react-native";
import React, { use, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { SafeAreaView } from "react-native-safe-area-context";

const index = () => {
  const [token, settoken] = useState<string>("");

  const saveToken = async () => {
    await SecureStore.setItemAsync("Password", "abcd1234e");
    settoken("Token Saved");
  };

  const getToken = async () => {
    const value = await SecureStore.getItemAsync("Password");
    settoken(value!);
  };

  const delteToken = async () => {
    await SecureStore.deleteItemAsync("Password");
    settoken("Token Delted");
  };

  const checkAvailability = async () => {
    const available = await SecureStore.isAvailableAsync();

    settoken(available ? "SecureStore Available" : "SecureStore Not Available");
  };

  const saveObj = async () => {
    const user = {
      name: "anukalp",
      age: 20,
      favLanguage: "JS",
    };

    await SecureStore.setItemAsync("user", JSON.stringify(user));
    settoken("Object Saved");
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        gap: 8,
      }}
    >
      <Button title="Save Token" onPress={saveToken} />
      <Button title="Get Token" onPress={getToken} />
      <Button title="Delete Token" onPress={delteToken} />
      <Button title="Check Availability" onPress={checkAvailability} />
      <Button title="Save Object" onPress={saveObj} />

      <View
        style={{
          marginTop: 10,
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
        <Text>{token}</Text>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({});

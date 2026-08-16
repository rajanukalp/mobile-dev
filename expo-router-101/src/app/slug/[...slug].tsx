import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";

const DynamicPage = () => {
  const {slug} = useLocalSearchParams();
 console.log(slug);
  return(
  <View>
    <Text>{
      Array.isArray(slug) ? slug.join("|") : slug
      }</Text>
  </View>
  )
};

export default DynamicPage;

const styles = StyleSheet.create({});

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const DynamicRoute = () => {
  const {DynamicRoute} = useLocalSearchParams();
  return (
    <View>
      <Text>{DynamicRoute}</Text>
    </View>
  )
}

export default DynamicRoute

const styles = StyleSheet.create({})

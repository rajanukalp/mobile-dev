import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const index = () => {
  const {topic} = useLocalSearchParams();
  return (
    <View>
      <Text>{topic}</Text>
    </View>
  )
}

export default index

const styles = StyleSheet.create({})

import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Button } from '@react-navigation/elements'

export default function AboutScreen() {
  const navigation = useNavigation<any>()
  return (
    <View>
      <Text>AboutScreen</Text>
      <Button onPressIn={() => navigation.popTo("Home")}>Go to HomeScreen</Button>
    </View>
  )
}

const styles = StyleSheet.create({})

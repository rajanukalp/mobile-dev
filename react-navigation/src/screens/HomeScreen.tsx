import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button } from '@react-navigation/elements'
import DetailsScreen from './DetailsScreen'
import { Link, useNavigation } from '@react-navigation/native'

const HomeScreen = () => {

  const navigation = useNavigation<any>()
  return (
    <View>
      <Text>HomeScreen</Text>
      {/* <Button screen={"Details"}>Go to Details Screen</Button>  */}
      {/* <Link screen={"Details"}>Go to Details Screen</Link>  */}
      <Button onPress= {()=> navigation.navigate("Details", {username:"Anukalp"})  }>Go to Details Screen</Button>
    </View>
  )
}

export default HomeScreen 

const styles = StyleSheet.create({})

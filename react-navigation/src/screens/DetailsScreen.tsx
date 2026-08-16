import { StyleSheet, Text, View,} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Button } from '@react-navigation/elements'

const DetailsScreen = ({route}:any) => {
  const navigation = useNavigation<any>()
  const {username} = route.params;
  return (
    <View>
      <Text>{username}</Text>
      <Button onPress= {()=>navigation.navigate("Profile")}>Go to Profile Screen</Button>
    </View>
  )
}

export default DetailsScreen

const styles = StyleSheet.create({})

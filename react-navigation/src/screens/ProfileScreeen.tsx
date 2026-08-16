import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { Button } from '@react-navigation/elements'

const ProfileScreeen = () => {
   const navigation = useNavigation<any>()
  return (
   
    <View>
      <Text>ProfileScreeen</Text>
      <Button onPressIn={()=> navigation.navigate("About")}>Go to AboutScreen</Button>

    </View>
  )
}

export default ProfileScreeen

const styles = StyleSheet.create({})

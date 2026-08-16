import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'


const Home = () => {
  return (
    <View>
      <Text>These Display Home Page</Text>
      <Link href={"./Profile"}>Static Route</Link>
      <Link href={"./nestedstatic/NestedStatic"}>Nested Static</Link>
      <Link href={"./2345"}>DynamicRoute</Link>
      <Link href={"./nesteddynamic/Introduction"}>Nested Dynamic</Link>
      <Link href={"./slug/Anukalp/Raj/B.Tech"}>Slug</Link>
      <Link href={"./login"}>Login</Link>
      <Link href={"./register"}>Register</Link>

    </View>
  )
}

export default Home

const styles = StyleSheet.create({})

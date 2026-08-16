import {
  AntDesign,
  Feather,
  FontAwesome,
  MaterialIcons,
} from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const SignPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View
      style={{
        alignItems: "center",
      }}
    >
      <Image
        style={{ width: 100, height: 100, marginTop: 60 }}
        source={require("@/assets/images/logo.png")}
      />
      <Text
        style={{
          marginTop: 20,
          fontSize: 40,
          fontWeight: "900",
        }}
      >
        Sign In
      </Text>
      <Text
        style={{
          marginTop: 10,
          color: "#898787",
        }}
      >
        Let's experience the joy of telecare AI.
      </Text>
      <View
        style={{
          width: "90%",
          marginTop: 30,
        }}
      >
        <Text
          style={{
            fontWeight: 900,
          }}
        >
          Email Address
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          borderWidth: 2,
          borderColor: "#52e91a",
          borderRadius: 15,
          width: "90%",
          alignItems: "center",
          paddingHorizontal: 10,
          marginTop: 10,
        }}
      >
        <MaterialIcons name="email" size={22} color="#888" />

        <TextInput
          style={{ flex: 1, marginLeft: 10 }}
          keyboardType="email-address"
          placeholder="elementary221b@gmail.com"
        />
      </View>
      <View
        style={{
          width: "90%",
          marginTop: 30,
        }}
      >
        <Text
          style={{
            fontWeight: 900,
          }}
        >
          Password
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          borderWidth: 2,
          borderColor: "#52e91a",
          borderRadius: 15,
          width: "90%",
          alignItems: "center",
          paddingHorizontal: 10,
          marginTop: 10,
        }}
      >
        <Feather name="lock" size={22} color="#888" />

        <TextInput
          style={{
            flex: 1,
            marginLeft: 10,
          }}
          placeholder="Enter your password..."
          secureTextEntry={!showPassword}
        />
        <Feather
          name={showPassword ? "eye" : "eye-off"}
          size={22}
          color="#888"
          onPress={() => setShowPassword(!showPassword)}
        />
      </View>
      <Pressable
        style={{
          height: 50,
          borderWidth: 2,
          borderColor: "#52e91a",
          borderRadius: 15,
          width: "90%",
          alignItems: "center",
          marginTop: 20,
          backgroundColor: "#52e91a",
        }}
        onPress={() => {
          alert("Sign in successful");
        }}
      >
        <Text
          style={{
            flex: 1,
            alignItems: "center",
            flexDirection: "row",
            color: "white",
            fontSize: 20,
            fontWeight: 800,
            marginTop: 7,
          }}
        >
          Sign In --
        </Text>
      </Pressable>
      <View
        style={{
          flexDirection: "row",
          gap: 6,
          marginTop: 30,
        }}
      >
        <Pressable
          onPress={() => alert("Google")}
          style={{
            width: 60,
            height: 60,
            borderWidth: 1,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
            borderColor: "#abaaaadd",
          }}
        >
          <AntDesign
            style={{
              color: "black",
            }}
            name="google"
            size={35}
            color="#DB4437"
          />
        </Pressable>

        <Pressable
          onPress={() => alert("Facebook")}
          style={{
            width: 60,
            height: 60,
            borderWidth: 1,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
            borderColor: "#abaaaadd",
          }}
        >
          <FontAwesome
            style={{
              color: "black",
            }}
            name="facebook"
            size={30}
            color="#1877F2"
          />
        </Pressable>
        <Pressable
          onPress={() => alert("Instagram")}
          style={{
            width: 60,
            height: 60,
            borderWidth: 1,
            borderRadius: 18,
            justifyContent: "center",
            alignItems: "center",
            borderColor: "#abaaaadd",
          }}
        >
          <AntDesign
            style={{
              color: "black",
            }}
            name="instagram"
            size={32}
            color="#E4405F"
          />
        </Pressable>
      </View>
      <Text
        style={{
          marginTop: 30,
          fontWeight: 500,
        }}
      >
        Don't have an account?
        <Text
          style={{
            color: "#52e91a",
            textDecorationLine: "underline",
            fontWeight: 400,
          }}
        >
          {" "}
          Sign Up
        </Text>
      </Text>
      <Text
        style={{
          marginTop: 15,
          color: "#52e91a",
          textDecorationLine: "underline",
        }}
      >
        Forgot your password?
      </Text>
    </View>
  );
};

export default SignPage;

const styles = StyleSheet.create({});

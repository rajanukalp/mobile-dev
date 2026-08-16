// import { useState } from "react";
// import { FlatList, StatusBar, Text } from "react-native";
// import {
//   SafeAreaView,
//   useSafeAreaInsets,
// } from "react-native-safe-area-context";

// export default function HomeScreen() {
//   const [name, setName] = useState("");
//   const items = Array.from({ length: 5 }, (_, i) => `Item${i + 1}`);
//   const [IsDarkMode, SetDarkMode] = useState(false);
//   const users = [
//     { id: "1", userName: "Anukalp", eamil: "anukalpraj@gmail.com" },
//     { id: "2", userName: "Abhinav", eamil: "abhinav@gmail.com" },
//     { id: "3", userName: "Rahul", eamil: "rahul@gmail.com" },
//     { id: "4", userName: "Ritik", eamil: "ritik@gmail.com" },
//   ];
//   const Insets = useSafeAreaInsets(); 
//   return (
//     //     <View>
//     //       <Text numberOfLines={3}>
//     //         Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni, possimus incidunt ipsam exercitationem molestias adipisci quaerat quae modi. Molestiae perferendis mollitia quod harum odit, inventore repellendus soluta ipsam molestias quo.
//     //       </Text>
//     //       <Image
//     //       source={{uri:"https://images.unsplash.com/photo-1769095383868-fee63d91bbd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",}}
//     //       width={350}
//     //       height={250}
//     //       />
//     //       <TextInput
//     //       placeholder="enter you name"
//     //       placeholderTextColor={"#828181dd"}
//     //       value={name}
//     //       onChangeText={setName}     //store the value of input on name variable.
//     //       style={{
//     //         borderWidth : 3,
//     //         borderColor: "#999595dd",
//     //         marginTop: 6,
//     //         fontSize: 20,
//     //         padding: 3,
//     //       }}

//     //       />

//     //       <Pressable
//     //   onPress={() => alert("Pressed")}
//     //   style={({ pressed }) => ({
//     //     backgroundColor: pressed ? "#f21e1edd" : "#ef8181",
//     //     margin: 5,
//     //     marginRight: 300,
//     //   })}
//     // >
//     //   {({ pressed }) => (
//     //     <>
//     //       <Text>Pressed ME</Text>
//     //       <Text>
//     //         {pressed ? "Pressing..." : "Press Me"}
//     //       </Text>
//     //     </>
//     //   )}
//     // </Pressable>

//     //     </View>

//     // <ScrollView
//     // style={{
//     //   flex:1,
//     //   backgroundColor: "#dddd"
//     // }}
//     // contentContainerStyle={{
//     //   padding: 16,
//     //   alignItems: "center"
//     // }}
//     // >
//     //   {items.map((e)=> <View
//     //   style={{
//     //     backgroundColor: "white",
//     //     padding:16,
//     //     borderRadius: 10,
//     //     marginBlock: 10,
//     //     shadowColor: "#000",
//     //     shadowOpacity:0.05,
//     //     shadowRadius: 4,
//     //     elevation: 2
//     //   }}
//     //   ><Text
//     //   style={{
//     //     fontSize: 20
//     //   }}
//     //   >{e}</Text></View>)}

//     //   <Switch
//     //   value={IsDarkMode}
//     //   onValueChange={SetDarkMode}
//     //   trackColor={{false:"#181212", true:"#f31616"}}
//     //   thumbColor={"red"}
//     //   />

//     // </ScrollView>
//     // <SafeAreaView edges={["top"]}>  // these thing wrap te the elementS
//     <StatusBar
//     barStyle={"dark-content"}  //control status bar
//     />
//       // <FlatList
//       // style={{
//       //   flex:1,
//       //   paddingTop: Insets.top     // we can use and control them in element.
//       // }}
//       //   data={users}
//       //   keyExtractor={(item) => item.id}
//       //   renderItem={({ item }) => <Text>{item.userName}</Text>}
//       // />
//     // </SafeAreaView>
//   );
// }
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { StyleSheet, Switch, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const themes = {
  light: {
    background: "#FFFFFF",
    card: "#F5F5F5",
    text: "#1A1A1A",
    subtext: "#666666",
    accent: "#6C63FF",
  },
  dark: {
    background: "#121212",
    card: "#1E1E1E",
    text: "#FFFFFF",
    subtext: "#AAAAAA",
    accent: "#9D97FF",
  },
};

const HomeScreen = () => {
  const systemScheme = useColorScheme(); //light \ dark
  const [manualDark, setManualDark] = useState<boolean | null>(null);

  const isDark = manualDark !== null ? manualDark : systemScheme === "dark";

  const theme = isDark ? themes.dark : themes.light;

  console.log(systemScheme);
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar style={manualDark ? "light" : "dark"} />
      {/* Header */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.title, { color: theme.text }]}>
          {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </Text>
        <Text style={[styles.subtitle, { color: theme.subtext }]}>
          System preference: {systemScheme ?? "unknown"}
        </Text>
      </View>

      {/* Toggle Row */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.text }]}>
            Override system theme
          </Text>
          <Switch
            value={manualDark ?? systemScheme === "dark"}
            onValueChange={setManualDark}
            trackColor={{ false: "#ddd", true: theme.accent }}
            thumbColor="white"
          />
        </View>
      </View>

      {/* Content Card */}
      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.title, { color: theme.accent }]}>
          Themed Card 🎨
        </Text>
        <Text style={[styles.subtitle, { color: theme.subtext }]}>
          Colors adapt to dark/light mode automatically
        </Text>
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  card: { padding: 20, borderRadius: 16 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "bold" },
  subtitle: { fontSize: 14, marginTop: 4 },
  label: { fontSize: 16 },
});

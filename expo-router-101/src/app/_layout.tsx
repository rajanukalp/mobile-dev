import { Stack } from "expo-router";

export default function RootLayout() {
  const isLoggedIn = true;
  return (
    <Stack>
      <Stack.Protected guard={!isLoggedIn}>
        <Stack.Screen
          name="(auth)"
          options={{
            headerShown: false,
          }}
        />
      </Stack.Protected>

      <Stack.Screen
        name="(tab)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="index"
        options={{
          // headerShown:false,
          headerTintColor: "orange",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 50,
          },
        }}
      />
      <Stack.Screen name= "(drawer)" options={{
        headerShown:false,
      }} />
    </Stack>
  );
}

import { useEffect, useState } from "react";
import { Text, View, Image, FlatList } from "react-native";

export default function Index() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    async function fetchUserData() {
      try {
        const res = await fetch(
          "https://api.freeapi.app/api/v1/public/books?page=1&limit=10&inc=kind%2Cid%2Cetag%2CvolumeInfo&query=tech"
        );

        const data = await res.json();

        console.log(data.data.data);

        setData(data.data.data);
      } catch (error) {
        console.log(error);
      }
    }

    fetchUserData();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              marginBottom: 20,
              padding: 15,
              borderWidth: 1,
              borderRadius: 10,
            }}
          >
            <Image
              source={{
                uri: item.volumeInfo?.imageLinks?.thumbnail,
              }}
              style={{
                width: 100,
                height: 150,
                marginBottom: 10,
              }}
              resizeMode="cover"
            />

            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
                marginBottom: 8,
              }}
            >
              {item.volumeInfo?.title || "No title"}
            </Text>

            <Text>
              Author:{" "}
              {item.volumeInfo?.authors?.join(", ") || "Unknown"}
            </Text>

            <Text>
              Published: {item.volumeInfo?.publishedDate || "Unknown"}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

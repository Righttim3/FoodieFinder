import { View, Text, StyleSheet, Image,  ScrollView,} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RestaurantDetailScreen({ route }) {
  const { restaurant } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {restaurant.name}
      </Text>

      <Image
        source={{ uri: restaurant.image_url }}
        style={styles.image}
      />

      <View style={styles.row}>
        <Text style={styles.text}>
          Price: {restaurant.price || "Not Available"}
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons
          name="star"
          size={20}
          color="gold"
        />
        <Text style={styles.text}>
          {restaurant.rating}
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons
          name="chatbubble"
          size={20}
          color="blue"
        />
        <Text style={styles.text}>
          {restaurant.review_count} Reviews
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons
          name="restaurant"
          size={20}
          color="tomato"
        />
        <Text style={styles.text}>
          {restaurant.categories
            ?.map((item) => item.title)
            .join(", ")}
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons
          name="location"
          size={20}
          color="red"
        />
        <Text style={styles.text}>
          {restaurant.location?.address1}
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons
          name="call"
          size={20}
          color="green"
        />
        <Text style={styles.text}>
          {restaurant.display_phone}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    marginLeft: 8,
  },
});
  



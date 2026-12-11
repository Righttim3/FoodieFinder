// import { View, Text } from "react-native";

// export default function HomeScreen() {
//   return (
//     <View>
//       <Text>Welcome to FoodieFinder 🍽️</Text>
//     </View>
//   );
// }



import { View, Text, Button } from "react-native";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";


export default function HomeScreen( { navigation}) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Welcome to FoodieFinder </Text>

      <Header />
      <SearchBar />

<Button
  title="View Restaurants"
  onPress={() => navigation.navigate("RestaurantList")}
/>

    </View>
  );
}
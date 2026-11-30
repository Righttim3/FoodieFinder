import { View, view, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";



export default function SearchBar() {
  return (
    <View
      style={styles.container}>
      <Ionicons name="search" size={24} color="gray" />

      <TextInput
        placeholder="Search restaurants..."
        style={styles.input} 
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: {
    flexDirection: "row",
    alignItems: "center", 
    margin: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,},

input: { marginLeft: 10, flex: 1, fontSize: 16, }, });
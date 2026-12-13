
import React from "react";
import { View, view, TextInput, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";



export default function SearchBar( { value, onChangeText, }) {
  return (


    <View style={styles.container}>
      <Ionicons
        name="search"
        size={24}
        color="gray"
      />

      <TextInput
        placeholder="Search restaurants..."
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
    

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 80,
    borderWidth: 1,
    borderColor: "#444",
    backgroundColor: "#fff",
    borderRadius: 5,
    paddingHorizontal: 15,
    marginVertical: 10,
  },

  input: {
    flex: 1,
    fontSize: 18,
    marginLeft: 10,
  },
});
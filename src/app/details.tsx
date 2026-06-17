import { useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";

export default function Details() {
  // -- recibiendo parametro de otra vista con el hooks useLocalSearchParams
  const params = useLocalSearchParams();
  console.log("VIEW DATA", params);
  // -- Fetch el item por el nombre
  useEffect(() => {
    // -- fectch metodo

    fetchPokemonByName();
  }, [params.name]);

  async function fetchPokemonByName() {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${params.name}`,
      );
      const data = await response.json();

      console.log("RESPONSE ", JSON.stringify(data[0]));
    } catch (e) {
      console.log("Error ", e);
    }
  }
  // -- Componente que se rederisa con la info y otros componentes
  return (
    <ScrollView contentContainerStyle={styles.containerScrollView}></ScrollView>
  );
}

const styles = StyleSheet.create({
  containerScrollView: {
    gap: 16,
    padding: 16,
  },
});

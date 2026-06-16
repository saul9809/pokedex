import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  // -- Pokemon Interface
  interface Pokemon {
    name: string;
    image: string;
    imageBack: string;
    types: PokemonType[];
    url: string;
  }

  interface PokemonType {
    type: {
      name: string;
      url: string;
    };
  }
  // -- Color backgound of each item
  const colorsByType: Record<string, string> = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD",
  };
  // -- Variables de estado
  const [pokemon, setPkemon] = useState<Pokemon[]>([]);
  // -- Check Data
  console.log(JSON.stringify(pokemon[0], null, 2)); ////////////////////////
  // -- Efecto secundario para obtener los pokemons
  useEffect(() => {
    // -- fetch pokemons
    fetchPokemons();
  }, []);

  // -- Fetching pokemons
  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20",
      );
      const data = await response.json();
      // -- Fetch multiple pokemons detalles
      const detailPokemon = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        }),
      );
      setPkemon(detailPokemon);
    } catch (e) {
      console.log(e);
    }
  }

  // -- Componente que se rederisa con la info y otros componentes
  return (
    <ScrollView contentContainerStyle={styles.containerScrollView}>
      {pokemon.map((pokemon) => (
        <Link
          key={pokemon.name}
          href={{ pathname: "/details", params: { name: pokemon.name } }}
        >
          <View
            style={{
              borderRadius: 16,
              backgroundColor:
                colorsByType[
                  pokemon.types[0].type.name as keyof typeof colorsByType
                ] + 60,
              padding: 20,
            }}
          >
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
            <View style={styles.containerImageView}>
              <Image
                source={{ uri: pokemon.image }}
                style={{ width: 150, height: 150 }}
              />
              <Image
                source={{ uri: pokemon.imageBack }}
                style={{ width: 150, height: 150 }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}
// --  Se crea un contenedor para el contenido principal
// --  el cual se compone de un objeto container que se le
// --  puede contruir con proiedades que dan estilo a la vista
// --  de forma general
const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
    textAlign: "center",
  },
  containerImageView: {
    flexDirection: "row",
    justifyContent: "center",
  },
  containerGeneralView: {
    borderRadius: 20,
  },
  containerScrollView: {
    gap: 16,
    padding: 20,
  },
});

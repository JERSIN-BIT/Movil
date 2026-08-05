import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.contenedor}>

      <Image
        source={require('./assets/avatar.png')}
        style={styles.imagen}
      />

      <Text style={styles.nombre}>María Pérez</Text>

      <Text style={styles.descripcion}>
        Desarrolladora React Native
      </Text>

      <View style={styles.botones}>

        <TouchableOpacity style={styles.boton}>
          <Text style={styles.textoBoton}>Seguir</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.boton}>
          <Text style={styles.textoBoton}>Mensaje</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "green",
    borderRadius: 20,
    margin: 20
  },

  imagen: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20
  },

  nombre: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10
  },

  descripcion: {
    fontSize: 20,
    color: "gray",
    marginBottom: 40
  },

  botones: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 250
  },

  boton: {
    backgroundColor: "green",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 20
  },

  textoBoton: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold"
  }
});
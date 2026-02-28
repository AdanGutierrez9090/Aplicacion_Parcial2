import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function AboutMeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sobre Mí</Text>
            <Text style={styles.desc}>Esta sección muestra mis gustos personales en comida y cine.</Text>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("FoodFav")}>
                <Text style={styles.buttonText}>Comidas Favoritas</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("MoviesFav")}>
                <Text style={styles.buttonText}>Películas Favoritas</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonHome} onPress={() => navigation.navigate("Home")}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: '#f8f9fa' },
    title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 15 },
    desc: { fontSize: 16, textAlign: "center", marginBottom: 30 },
    button: { backgroundColor: '#6f42c1', padding: 15, borderRadius: 10, marginVertical: 10, alignItems: 'center' },
    buttonHome: { backgroundColor: '#6c757d', padding: 15, borderRadius: 10, marginTop: 20, alignItems: 'center' },
    buttonText: { color: 'white', fontSize: 16, fontWeight: '600' }
});
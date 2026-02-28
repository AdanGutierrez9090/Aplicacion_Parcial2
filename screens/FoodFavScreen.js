import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function FoodFavScreen({ navigation }) {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Mis Comidas Favoritas</Text>
            
            <View style={styles.card}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1513104890138-7c749659a591' }} 
                    style={styles.img} 
                />
                <Text style={styles.subtitle}>Pizza Pepperoni</Text>
            </View>

            <View style={styles.card}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f' }} 
                    style={styles.img} 
                />
                <Text style={styles.subtitle}>Tacos al Pastor</Text>
            </View>

            <View style={styles.card}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c' }} 
                    style={styles.img} 
                />
                <Text style={styles.subtitle}>Sushi Roll</Text>
            </View>

            <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                <Text style={styles.buttonText}>Volver a Sobre Mí</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { alignItems: "center", padding: 20 },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
    card: { marginBottom: 20, alignItems: 'center' },
    img: { width: 300, height: 200, borderRadius: 10 },
    subtitle: { fontSize: 18, marginTop: 10, fontWeight: '600' },
    button: { backgroundColor: '#6f42c1', padding: 15, borderRadius: 10, marginTop: 20, width: '100%', alignItems: 'center' },
    buttonText: { color: 'white', fontWeight: 'bold' }
});
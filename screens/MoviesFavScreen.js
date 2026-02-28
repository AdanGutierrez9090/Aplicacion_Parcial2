import React from "react";
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function MoviesFavScreen({ navigation }) {
    return (
        <ScrollView style={styles.background} contentContainerStyle={styles.container}>
            <Text style={styles.title}>Mis Películas Favoritas</Text>
            <Text style={styles.subtitle}>Cine seleccionado - Portafolio Personal</Text>
            
            <View style={styles.movieCard}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=600' }} 
                    style={styles.img} 
                />
                <View style={styles.infoContainer}>
                    <Text style={styles.movieTitle}>Interstellar</Text>
                    <Text style={styles.movieDesc}>Un viaje épico a través de un agujero de gusano para salvar la humanidad.</Text>
                </View>
            </View>

            <View style={styles.movieCard}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600' }} 
                    style={styles.img} 
                />
                <View style={styles.infoContainer}>
                    <Text style={styles.movieTitle}>Spider-Man</Text>
                    <Text style={styles.movieDesc}>Aventuras en el multiverso con una estética visual impresionante.</Text>
                </View>
            </View>

            <View style={styles.movieCard}>
                <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=600' }} 
                    style={styles.img} 
                />
                <View style={styles.infoContainer}>
                    <Text style={styles.movieTitle}>The Batman</Text>
                    <Text style={styles.movieDesc}>Justicia y misterio en las sombras de una ciudad gótica.</Text>
                </View>
            </View>

            <TouchableOpacity 
                style={styles.buttonBack} 
                onPress={() => navigation.goBack()}
            >
                <Text style={styles.buttonText}>Volver a Sobre Mí</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    container: { 
        alignItems: "center", 
        paddingBottom: 40,
        paddingTop: 20 
    },
    title: { 
        fontSize: 28, 
        fontWeight: "bold", 
        color: '#E50914', 
        marginBottom: 5,
        textAlign: 'center'
    },
    subtitle: {
        color: '#666',
        fontSize: 14,
        marginBottom: 25,
    },
    movieCard: { 
        width: '90%',
        backgroundColor: '#161616', 
        borderRadius: 15,
        marginBottom: 20,
        overflow: 'hidden', 
        borderWidth: 1,
        borderColor: '#222'
    },
    img: { 
        width: '100%', 
        height: 350,
        resizeMode: 'cover',
        backgroundColor: '#1a1a1a'
    },
    infoContainer: {
        padding: 15,
        borderTopWidth: 1,
        borderTopColor: '#222'
    },
    movieTitle: { 
        fontSize: 22, 
        color: '#fff', 
        fontWeight: 'bold' 
    },
    movieDesc: {
        color: '#999',
        fontSize: 14,
        marginTop: 5,
        lineHeight: 20
    },
    buttonBack: { 
        backgroundColor: '#E50914', 
        paddingVertical: 15, 
        paddingHorizontal: 50,
        borderRadius: 30, 
        marginTop: 10,
    },
    buttonText: { 
        color: 'white', 
        fontWeight: 'bold',
        fontSize: 16 
    }
});
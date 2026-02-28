import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>WENA NOCHE</Text>
            <Text style={styles.info}>Nombre: Adan Ivan Gutierrez Rodriguez</Text>
            <Text style={styles.info}>Carrera: TI BIS </Text>
            <Text style={styles.info}>Cuatrimestre: 5°B </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("ExampleEvent", { nombre: 'Adan Ivan' })}
            >
                <Text style={styles.buttonText}>Ir a ExampleEvent</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Counter")}
            >
                <Text style={styles.buttonText}>Ir a Counter</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.buttonAbout}
                onPress={() => navigation.navigate("AboutMe")}
            >
                <Text style={styles.buttonText}>Ir a Sobre Mí</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: "center", 
        padding: 20, 
        backgroundColor: 'rgba(206, 208, 45, 0.53)' 
    },
    title: { 
        fontSize: 28, 
        fontWeight: "bold", 
        textAlign: "center", 
        marginBottom: 20 
    },
    info: { 
        fontSize: 18, 
        textAlign: "center", 
        marginBottom: 5 
    },
    button: { 
        backgroundColor: '#007AFF', 
        padding: 15, 
        borderRadius: 10, 
        marginVertical: 10, 
        alignItems: 'center' 
    },
    buttonAbout: { 
        backgroundColor: '#28a745', 
        padding: 15, 
        borderRadius: 10, 
        marginVertical: 10, 
        alignItems: 'center' 
    },
    buttonText: { 
        color: 'white', 
        fontSize: 16, 
        fontWeight: '600' 
    }
});
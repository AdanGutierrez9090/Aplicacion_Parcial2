import React from "react";
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';

export default function ExampleEvent({ navigation, route }) { 
    const { nombre } = route.params || {};
    const total = route.params?.total;

    const handleShowData = () => {
        Alert.alert("Datos Recibidos", `Nombre: ${nombre || 'Adan Ivan'}\nContador: ${total ?? 'Sin datos'}`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pantalla de Eventos</Text>
            <Text style={styles.desc}>Aquí se reciben y muestran los parámetros de navegación.</Text>
            
            {nombre && <Text style={styles.text}>Hola, {nombre}</Text>}
            {total !== undefined && <Text style={styles.text}>Contador recibido: {total}</Text>}

            <TouchableOpacity style={styles.buttonAlert} onPress={handleShowData}>
                <Text style={styles.buttonText}>Mostrar Alert</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonHome} onPress={() => navigation.navigate("Home")}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: 'rgba(42, 255, 34, 0.53)' },
    title: { fontSize: 25, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
    desc: { textAlign: 'center', marginBottom: 20, opacity: 0.8 },
    text: { fontSize: 20, textAlign: "center", marginBottom: 15, fontWeight: '600' },
    buttonAlert: { backgroundColor: '#ff4757', padding: 15, borderRadius: 10, marginVertical: 10, alignItems: 'center' },
    buttonHome: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, marginTop: 20, alignItems: 'center' },
    buttonText: { color: 'white', fontSize: 16, fontWeight: '600' }
});
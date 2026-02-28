import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Counter({ navigation }) { 
    const [count, setCount] = useState(0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contador</Text>
            <Text style={styles.value}>{count}</Text>

            <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
                <Text style={styles.buttonText}>Incrementar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => setCount(count - 1)}>
                <Text style={styles.buttonText}>Disminuir</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => setCount(0)}>
                <Text style={styles.buttonText}>Reiniciar</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.buttonSend}
                onPress={() => navigation.navigate("ExampleEvent", { total: count })}
            >
                <Text style={styles.buttonText}>Enviar a Eventos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonHome} onPress={() => navigation.navigate("Home")}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: '700', textAlign: 'center', marginBottom: 12 },
    value: { fontSize: 48, fontWeight: '800', textAlign: 'center', marginBottom: 20 },
    button: { backgroundColor: "rgba(67, 105, 255, 0.53)", padding: 12, borderRadius: 10, marginBottom: 10, alignItems: "center" },
    buttonSend: { backgroundColor: "#e67e22", padding: 12, borderRadius: 10, marginBottom: 10, alignItems: "center" },
    buttonHome: { backgroundColor: "#6c757d", padding: 12, borderRadius: 10, alignItems: "center" },
    buttonText: { color: "white", fontWeight: "bold", fontSize: 16 }
});
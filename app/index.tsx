import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, SafeAreaView } from "react-native"
import { useState, useEffect } from "react"
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Home() {
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] = useState<string | null>(null)

    useEffect(() => {
        loadAnimal()
    }, [])

    async function saveAnimal() {
        if (!value.trim()) return; // ป้องกันการบันทึกค่าว่าง
        try {
            await AsyncStorage.setItem("animal", value)
            setAnimalName(value)
            setValue("")
        } catch (e) {
            console.error("Failed to save", e)
        }
    }

    async function loadAnimal() {
        try {
            const a = await AsyncStorage.getItem("animal")
            setAnimalName(a) // ถ้าไม่มีจะเป็น null
        } catch (e) {
            console.error("Failed to load", e)
        }
    }

    async function deleteAnimal() {
        try {
            await AsyncStorage.removeItem("animal")
            setAnimalName(null)
        } catch (e) {
            console.error("Failed to delete", e)
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboardView}
            >
                <View style={styles.card}>
                    {/* Header Section */}
                    <Text style={styles.title}>My Favorite Animal</Text>
                    
                    <View style={styles.displayContainer}>
                        <Text style={styles.label}>Current Animal:</Text>
                        <Text style={styles.resultText}>
                            {animalName ? animalName : "No animal saved"}
                        </Text>
                    </View>

                    {/* Input Section */}
                    <TextInput
                        style={styles.input}
                        value={value}
                        onChangeText={setValue}
                        placeholder="Type animal name..."
                        placeholderTextColor="#A0A0A0"
                    />

                    {/* Action Buttons */}
                    <TouchableOpacity style={styles.saveButton} onPress={saveAnimal}>
                        <Text style={styles.saveButtonText}>Save Animal</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.deleteButton} onPress={deleteAnimal}>
                        <Text style={styles.deleteButtonText}>Remove Data</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6", // พื้นหลังสีเทาอ่อนสบายตา
    },
    keyboardView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    card: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 30,
        // Shadow (เงา)
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5, // เงาสำหรับ Android
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#1F2937",
        textAlign: "center",
        marginBottom: 25,
    },
    displayContainer: {
        marginBottom: 20,
        alignItems: 'center',
        padding: 15,
        backgroundColor: "#F9FAFB",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    label: {
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 5,
        textTransform: 'uppercase',
        letterSpacing: 1
    },
    resultText: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#4F46E5", // สี Indigo
    },
    input: {
        backgroundColor: "#F3F4F6",
        borderRadius: 12,
        paddingVertical: 15,
        paddingHorizontal: 20,
        fontSize: 16,
        color: "#333",
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "transparent",
    },
    saveButton: {
        backgroundColor: "#4F46E5", // ปุ่มสีหลัก
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 10,
        shadowColor: "#4F46E5",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 4,
    },
    saveButtonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
    deleteButton: {
        backgroundColor: "white", // ปุ่มรอง
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#EF4444",
    },
    deleteButtonText: {
        color: "#EF4444", // สีแดง
        fontSize: 16,
        fontWeight: "600",
    },
})

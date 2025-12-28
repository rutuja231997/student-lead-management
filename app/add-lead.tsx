import { router } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from "react-native";

import { LeadSchema } from "@/schemas/lead.schema";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Lead } from "@/typings/lead-types";

export default function AddLead(){
    
    const [form, setForm] = useState<Lead>({
        id: '',
        name: '',
        phone: '',
        course: '',
    })
    
    const handleChange = (key: keyof Lead, value:string)=>{
        setForm(prev=> ({ ...prev, [key]:value }))
    }

    const handleSubmit = async()=>{
        const result = LeadSchema.safeParse({
            name: form.name,
            phone: form.phone,
            course: form.course
        })

        if(!result.success){
            const errorMessage = result.error.issues[0].message;
            Alert.alert("Validation Error", errorMessage);
            return;
        }

        const newLead = { ...form, id:Date.now().toString()};

        try{
            const stored = await AsyncStorage.getItem('leads');
            const leads = stored ? JSON.parse(stored) : [];

            const updated = [...leads, newLead];
            await AsyncStorage.setItem('leads', JSON.stringify(updated));
        
            if(Platform.OS === "android"){
                ToastAndroid.show("Lead added successfully", ToastAndroid.SHORT)
            }

            setForm({id: "", name: "", phone: "", course:""})
            router.back();

        }catch{
            Alert.alert("Error", "Failed to save lead")
        }
    }

    return(
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Add New Lead</Text>

          {/* Name */}
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter student name"
            value={form.name}
            onChangeText={(text) => handleChange("name", text)}
            returnKeyType="next"
          />

          {/* Phone */}
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
            value={form.phone}
            onChangeText={(text) => handleChange("phone", text)}
            returnKeyType="next"
          />

          {/* Course */}
          <Text style={styles.label}>Course</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter course name"
            value={form.course}
            onChangeText={(text) => handleChange("course", text)}
            returnKeyType="done"
          />

          {/* Submit Button */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Add Lead</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
    )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,
    elevation: 6, // Android shadow
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#0F172A",
  },

  label: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#F8FAFC",
  },

  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 24,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

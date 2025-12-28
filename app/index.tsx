import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';

import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { Alert, FlatList, StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from 'react-native';

import { Lead } from '@/typings/lead-types';

const App = () => {
  const [leads, setLeads] = useState<Lead[]>([]);

  //fetching all leads from localstorage
  const loadLeads = async()=>{
    const stored = await AsyncStorage.getItem('leads');
    const parsedLeads: Lead[] = stored ? JSON.parse(stored) : [];
    setLeads(parsedLeads);
  }

    
  
  const handleDelete = async(id:string)=>{
    const updatedLeads = leads.filter((lead)=>lead.id !== id );

    setLeads(updatedLeads);

    await AsyncStorage.setItem(`leads`, JSON.stringify(updatedLeads));

     ToastAndroid.show("Lead delete successfully", ToastAndroid.SHORT)
  }

  const confirmDelete = (id:string)=>{
    Alert.alert(
      "Delete Lead",
      "Are you sure want to delete the lead?",
      [
        { text:"Cancel", style:"cancel" },
        { text:"Delete", style:"destructive", onPress:()=>handleDelete(id)}
      ],
      { cancelable: true }
    )
  }

  useFocusEffect(
    useCallback(()=>{
      loadLeads()
    }, [])
  )

  return (
        <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Leads Manager</Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/add-lead")}
        >
          <Text style={styles.addButtonText}>+ Add Lead</Text>
        </TouchableOpacity>
      </View>

      {/* Leads List */}
      <FlatList
        data={leads}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No leads added yet</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() =>
              router.push({ pathname: "/details", params: item })
            }
          >
            <View style={styles.leadInfo}>
            <View style={styles.row}>
              <FontAwesome6 name="circle-user" size={16} color="black"/>
              <Text style={styles.name}>{item.name}</Text>
            </View>

            <View style={styles.row}>
              <FontAwesome name='phone' size={16} color="green"/> 
              <Text style={styles.meta}>{item.phone}</Text>
            </View>

            <View style={styles.row}>
              <MaterialIcons name='school' size={16} color="black"/>
              <Text style={styles.meta}> {item.course}</Text>
            </View>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => confirmDelete(item.id)}
            >
             <View style={styles.row}>
                <Text style={styles.deleteText}>Delete</Text>
                <FontAwesome name='trash-o' size={16} color="red"/>
             </View>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>

  )
}

export default App;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    paddingHorizontal: 16,
    paddingTop: 50,
  },

  leadInfo:{
    flex:1,
  },

  row:{
    flexDirection: "row",
    alignItems: "center",
    justifyContent:"flex-start",
    gap:8,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 10,
  },

  addButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0F172A",
  },

  meta: {
    fontSize: 14,
    color: "#475569",
    marginTop: 4,
  },

  deleteBtn: {
    backgroundColor: "#FEE2E2",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },

  deleteText: {
    color: "#DC2626",
    fontWeight: "600",
    fontSize:13,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#64748B",
    fontSize: 16,
  },
});

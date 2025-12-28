import { router, useLocalSearchParams } from 'expo-router';

import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Lead } from '@/typings/lead-types';

const Details = () => {

  const { id, name, phone, course } = useLocalSearchParams<Lead>();
  


  return (
       <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>Lead Details</Text>

        <View style={styles.detailRow}>
          <MaterialIcons name='fingerprint' size={18} color="#475569"/>
          <Text style={styles.label}>ID</Text>
        </View>
        <Text style={styles.value}>{id}</Text>

        <View style={styles.detailRow}>
          <FontAwesome6 name="circle-user" size={18} color="#0F172A"/>
          <Text style={styles.label}>Name</Text>
        </View>
        <Text style={styles.value}>{name}</Text>

        <View style={styles.detailRow}>
          <FontAwesome name='phone' size={18} color="green"/>
          <Text style={styles.label}>Phone</Text>
        </View>
        <Text style={styles.value}>{phone}</Text>

        <View style={styles.detailRow}>
          <MaterialIcons name="school" size={18} color="#0F172A"/>
          <Text style={styles.label}>Course</Text>
        </View>
        <Text style={styles.value}>{course}</Text>

        {/* Actions */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Details


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    padding: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 22,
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

  detailRow: {
    flexDirection:"row",
    alignItems:"center",
    gap:8,
    marginTop: 16,
  },

  label: {
    fontSize: 14,
    color: "#475569",
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0F172A",
    marginLeft: 25,
  },

  backButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
  },

  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

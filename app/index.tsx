import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';


type Props = NativeStackScreenProps<any>;

export default function Home({ navigation }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>TP Lycées</Text>
      
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('lyceepriv')}>
        <Text style={styles.btnText}>Lycées Privés Paris</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('nbrlyceeac')}>
        <Text style={styles.btnText}>Nombre par Académie</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('accpro')}>
        <Text style={styles.btnText}>Académie Top Pro</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('creteilmail')}>
        <Text style={styles.btnText}>Emails Créteil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('majlyceecreteil')}>
        <Text style={styles.btnText}>Mises à jour 2026</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, color: '#2c3e50' },
  btn: { backgroundColor: '#3498db', padding: 15, borderRadius: 10, width: '100%', marginBottom: 15 },
  btnText: { color: 'white', fontSize: 16, fontWeight: '600', textAlign: 'center' }
});
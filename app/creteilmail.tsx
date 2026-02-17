import React from 'react';
import { View, Text, FlatList, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import data from './(tabs)/lycees-donnees-generales-v1.json';


export default function mails() {


  // Filtre : Académie Créteil + Avoir un mail
  const lycees = data.filter(l => l.academie === 'Créteil');

  return (
    <View style={styles.container}>
      <FlatList
        data={lycees}
        keyExtractor={(item) => item.code_uai}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.nom_etablissement}</Text>
            {item.mail ? (
              <TouchableOpacity onPress={() => Linking.openURL(`mailto:${item.mail}`)}>
                <Text style={styles.mail}>{item.mail}</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.noMail}>Aucun email renseigné</Text>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  card: { padding: 15, borderBottomWidth: 1, borderColor: '#eee' },
  name: { fontSize: 14, fontWeight: 'bold' },
  mail: { color: 'blue', marginTop: 5, textDecorationLine: 'underline' },
  noMail: { color: 'gray', fontStyle: 'italic', marginTop: 5 }
});
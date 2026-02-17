import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import data from './(tabs)/lycees-donnees-generales-v1.json';

export default function Private() {
  const filtered = data.filter((l: any) => 
    l.academie === "Paris" && l.statut === "privé" && l.contrat_etablissement.includes("sous contrat")
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        renderItem={({ item }) => (
          <View style={styles.card}><Text style={styles.bold}>{item.nom_etablissement}</Text><Text>{item.libelle}</Text></View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 10 }, card: { padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 5 }, bold: { fontWeight: 'bold' } });
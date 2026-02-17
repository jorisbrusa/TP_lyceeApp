import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import data from './(tabs)/lycees-donnees-generales-v1.json';


export default function majlyceecreteil() {


  // Filtre : Créteil ET date commence par "2026"
  const updates = data.filter(l => 
    l.academie === 'Créteil' && 
    l.date_maj && 
    l.date_maj.startsWith('2026')
  );

  return (
    <View style={styles.container}>
      {updates.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Aucun lycée de Créteil n'a été mis à jour en 2026 pour le moment.</Text>
          <Text style={{marginTop: 10, color: 'gray'}}>(Vérifiez le fichier JSON, les dates s'arrêtent peut-être en 2025)</Text>
        </View>
      ) : (
        <FlatList
          data={updates}
          keyExtractor={(item) => item.code_uai}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.nom_etablissement}</Text>
              <Text style={styles.date}>MAJ : {item.date_maj}</Text>
              <Text>{item.adresse_postale}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: { backgroundColor: '#e8f5e9', padding: 15, marginBottom: 10, borderRadius: 5 },
  name: { fontWeight: 'bold', fontSize: 16 },
  date: { color: 'green', fontWeight: 'bold', marginVertical: 5 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 18, textAlign: 'center' }
});
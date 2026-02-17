import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import data from './(tabs)/lycees-donnees-generales-v1.json';


export default function nbrlyceeac() {
 

  // Calcul du nombre de lycées par académie
  const statsMap = data.reduce((acc: Record<string, number>, curr) => {
    const academie = curr.academie || 'Inconnue';
    acc[academie] = (acc[academie] || 0) + 1;
    return acc;
  }, {});

  // Transformation en tableau pour la FlatList
  const statsArray = Object.keys(statsMap)
    .map(key => ({ academie: key, count: statsMap[key] }))
    .sort((a, b) => b.count - a.count); // Tri décroissant

  return (
    <View style={styles.container}>
      <FlatList
        data={statsArray}
        keyExtractor={(item) => item.academie}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.academie}</Text>
            <Text style={styles.count}>{item.count}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderColor: '#ddd', backgroundColor: 'white' },
  name: { fontSize: 16 },
  count: { fontWeight: 'bold', fontSize: 16, color: '#2c3e50' }
});
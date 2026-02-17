import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import data from './(tabs)/lycees-donnees-generales-v1.json';


export default function TopProfessions() {


  // 1. Filtrer uniquement les lycées professionnels
  const pros = data.filter(l => l.academie.includes('Créteil') && l.nature_uai.includes('lycée professionnel'));

  // 2. Compter par académie
  const counts = pros.reduce((acc: Record<string, number>, curr) => {
    const ac = curr.academie || 'Autre';
    acc[ac] = (acc[ac] || 0) + 1;
    return acc;
  }, {});

  // 3. Trouver le max
  let maxAcademie = '';
  let maxCount = 0;

  Object.entries(counts).forEach(([academie, count]) => {
    if (count > maxCount) {
      maxCount = count;
      maxAcademie = academie;
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>L'académie possédant le plus de lycées professionnels est :</Text>
      
      <View style={styles.resultBox}>
        <Text style={styles.winner}>{maxAcademie}</Text>
        <Text style={styles.score}>{maxCount} établissements</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  label: { fontSize: 18, textAlign: 'center', marginBottom: 20 },
  resultBox: { padding: 30, backgroundColor: '#2c3e50', borderRadius: 15, alignItems: 'center' },
  winner: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  score: { fontSize: 20, marginTop: 10, color: '#fff' }
});
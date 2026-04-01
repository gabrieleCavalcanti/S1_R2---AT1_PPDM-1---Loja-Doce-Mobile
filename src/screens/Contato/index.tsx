import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AntDesign, FontAwesome } from '@expo/vector-icons';

export default function Contato() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Fale com Doçuras da Jô</Text>

      <View style={styles.item}>
        <AntDesign name="phone" size={24} color="#315786" />
        <Text style={styles.itemText}>Telefone: (11) 99999-9999</Text>
      </View>

      <View style={styles.item}>
        <FontAwesome name="whatsapp" size={24} color="green" />
        <Text style={styles.itemText}>WhatsApp: (11) 99999-9999</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Endereço: Rua dos Doces, 123, São Paulo - SP</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.label}>CNPJ:</Text>
        <Text style={styles.itemText}>12.345.678/0001-90</Text>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f8f9fb',
    flexGrow: 1,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 20,
    color: '#315786',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#315786',
    marginRight: 5,
  },
});
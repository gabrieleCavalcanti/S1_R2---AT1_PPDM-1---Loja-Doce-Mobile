import { TouchableOpacity, Image, Alert, Pressable, ScrollView, StyleSheet, Text, View, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';


export default function Produtos() {
  const adicionarCarrinho = () => {
    Alert.alert('Sucesso', 'Produto adicionado ao carrinho!');
  };

  const [quantidade, setQuantidade] = useState(1);
  const aumentar = () => setQuantidade(quantidade + 1);
  const diminuir = () => {
    if (quantidade > 1) setQuantidade(quantidade - 1);
  };

  const [modalVisible, setModalVisible] = useState(false);
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#113868' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container} >

          <View style={styles.card}>
            <Image
              source={{ uri: 'https://saborecia.com.br/wp-content/uploads/2020/08/MG_4421-scaled.jpg' }}
              style={styles.image}
              resizeMode='cover'
            />
            <Text style={{ fontSize: 20, marginTop: 10 }}> 10 Doces Gourmet </Text>
            <Text style={{ fontSize: 18, color: 'green' }}> R$ 50,00 </Text>
            <Text style={{ fontSize: 16 }}>PIX 5% OFF </Text>

            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.button}>
              <Text style={{ color: 'white', fontSize: 16 }}>Adicionar ao carrinho</Text>
            </TouchableOpacity>

          </View>



          <View style={styles.card}>
            <Image
              source={{ uri: 'https://saborecia.com.br/wp-content/uploads/2020/05/image-26-600x652.png' }}
              style={styles.image}
              resizeMode='cover'
            />
            <Text style={{ fontSize: 20, marginTop: 10 }}> Bolo recheado Delícia de Morango </Text>
            <Text style={{ fontSize: 18, color: 'green' }}> R$ 120,00 </Text>
            <Text style={{ fontSize: 16 }}>PIX 5% OFF </Text>

            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.button}>
              <Text style={{ color: 'white', fontSize: 16 }}>Adicionar ao carrinho</Text>
            </TouchableOpacity>

          </View>



          <View style={styles.card}>
            <Image
              source={{ uri: 'https://static.itdg.com.br/images/640-400/3c2171973e8ed17a2b0e75a00d9e40c1/morango-do-amor-zoom.jpg' }}
              style={styles.image}
              resizeMode='cover'
            />
            <Text style={{ fontSize: 20, marginTop: 10 }}> Morango do amor </Text>
            <Text style={{ fontSize: 18, color: 'green' }}> R$ 12,00 </Text>
            <Text style={{ fontSize: 16 }}>PIX 5% OFF </Text>

            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.button}>
              <Text style={{ color: 'white', fontSize: 16 }}>Adicionar ao carrinho</Text>
            </TouchableOpacity>

          </View>



          <View style={styles.card}>
            <Image
              source={{ uri: 'https://www.prazeresdamesa.com.br/wp-content/uploads/2015/03/OVO-DE-PASCOA-e1552489777164.jpg' }}
              style={styles.image}
              resizeMode='cover'
            />
            <Text style={{ fontSize: 20, marginTop: 10 }}> Ovo de Pascoa de Oreo </Text>
            <Text style={{ fontSize: 18, color: 'green' }}> R$ 150,00 </Text>
            <Text style={{ fontSize: 16 }}>PIX 5% OFF </Text>

            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.button}>
              <Text style={{ color: 'white', fontSize: 16 }}>Adicionar ao carrinho</Text>
            </TouchableOpacity>

          </View>


          <View style={styles.card}>
            <Image
              source={{ uri: 'https://casaeconstrucao.org/wp-content/uploads/2021/04/23-cesta-com-chocolates-caseiros.jpg' }}
              style={styles.image}
              resizeMode='cover'
            />
            <Text style={{ fontSize: 20, marginTop: 10 }}> Cesta do Amor </Text>
            <Text style={{ fontSize: 18, color: 'green' }}> R$ 99,00 </Text>
            <Text style={{ fontSize: 16 }}>PIX 5% OFF </Text>

            <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.button}>
              <Text style={{ color: 'white', fontSize: 16 }}>Adicionar ao carrinho</Text>
            </TouchableOpacity>

          </View>

          <Modal visible={modalVisible} onRequestClose={() => setModalVisible(false)} animationType='fade' transparent={true}>
            <View style={styles.overlay}>
              <View style={styles.modalBox}>
                <Pressable onPress={() => setModalVisible(false)} style={styles.closeButton} >
                  <Ionicons name="close" size={22} color="red" />

                </Pressable>

                <Text>Selecione a Quantidade</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 10, marginTop: 20 }}>
                  <TouchableOpacity
                    onPress={diminuir}
                    style={{ backgroundColor: '#ddd', padding: 10, borderRadius: 20 }}
                  >
                    <Text style={{ fontSize: 10, fontWeight: 'bold' }}> - </Text>
                  </TouchableOpacity>

                  <Text style={{ fontSize: 15, marginHorizontal: 10 }}>{quantidade}</Text>

                  <TouchableOpacity
                    onPress={aumentar}
                    style={{ backgroundColor: '#ddd', padding: 10, borderRadius: 20 }}
                  >
                    <Text style={{ fontSize: 10, fontWeight: 'bold' }}> + </Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity onPress={adicionarCarrinho} style={styles.button}>
                  <Text style={{ color: 'white', fontSize: 16 }}>Adicionar ao carrinho</Text>

                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </ScrollView>

      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#315786',
    width: 200,
    height: 45,
    marginTop: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  container: {
    paddingBottom: 100,
    alignItems: 'center'
  },

  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center"
  },
  modalBox: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    alignItems: "center"
  },
  closeButton: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 35,
    height: 35,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  }
});

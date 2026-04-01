import { Image, ScrollView, StyleSheet, Text, View, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {

    const navigation = useNavigation();
    return (
        // <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >

            <ScrollView contentContainerStyle={styles.container}>
                
                <View style={styles.about}>
                    <Image
                        source={{ uri: 'https://static.goomer.app/stores/169961/products/mobile_menu/templates/277018/logo_v1639513479.jpeg?w=1920' }}
                        style={{ width: 450, height: 300 }}
                        resizeMode='cover'>
                    </Image>
                    <Text style={styles.info}>
                        Doceria da Jô é o lugar perfeito para quem ama doces feitos com carinho e qualidade. Cada receita é preparada com ingredientes selecionados, trazendo aquele sabor caseiro que conquista logo na primeira mordida.
                    </Text>

                </View>


                <TouchableOpacity onPress={() => navigation.navigate('Produtos')} style={styles.buttonProdutos}>
                    <Text style={{ color: 'white', fontSize: 18 }}>
                        Nossos Produtos
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Contato')} style={styles.buttonContatos}>
                    <Text style={{ color: '#315786', fontSize: 18 }}>
                        Contatos
                    </Text>
                </TouchableOpacity>
            </ScrollView>

        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#e4e1e1',
        alignItems: 'center',
    },
    about: {
        alignItems: 'center',
        justifyContent: 'center',
                paddingHorizontal: 10,

    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 15,
        color: '#315786'
    },
    info: {
        fontSize: 25,
        marginTop: 20,
        paddingHorizontal: 20,
        textAlign: 'justify',
        backgroundColor: '#315786',
        color: 'white',
        borderRadius: 20,
        padding: 20,


    },
    buttonProdutos: {
        width: '95%',
        height: 48,
        borderRadius: 10,
        marginTop: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#315786'
    },
    buttonContatos: {
        width: '95%',
        height: 48,
        borderRadius: 10,
        marginTop: 20,
        alignItems: 'center',
        justifyContent: 'center'
    }

});

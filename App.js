import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  Alert, 
  ScrollView, 
  SafeAreaView,
  StatusBar 
} from 'react-native';

const App = () => {
  const [produto, setProduto] = useState('Hambúrguer');
  const [bebida, setBebida] = useState('Refrigerante');

  const cardapio = {
    Hambúrguer: { preco: 25.00, img: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png' },
    Pizza: { preco: 40.00, img: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png' },
    'Hot Dog': { preco: 15.00, img: 'https://tse2.mm.bing.net/th/id/OIP.dCRY7fCC2oqO1L-F4GxpsgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3' },
    Refrigerante: { preco: 8.00, img: 'https://cdn-icons-png.flaticon.com/512/2405/2405479.png' },
    Suco: { preco: 10.00, img: 'https://cdn-icons-png.flaticon.com/512/1208/1208328.png' },
    Água: { preco: 5.00, img: 'https://cdn-icons-png.flaticon.com/512/3100/3100566.png' },
  };

  const total = cardapio[produto].preco + cardapio[bebida].preco;

  const confirmarPedido = () => {
    Alert.alert(
      "Pedido Confirmado! ",
      `RESUMO DO PEDIDO:\n\n` +
      `🍔 Lanche: ${produto} (R$ ${cardapio[produto].preco.toFixed(2)})\n` +
      `🥤 Bebida: ${bebida} (R$ ${cardapio[bebida].preco.toFixed(2)})\n\n` +
      `💰 TOTAL: R$ ${total.toFixed(2)}`,
      [{ text: "OK", onPress: () => console.log("Finalizado") }]
    );
  };

  const Seletor = ({ opcoes, selecionado, setSelecionado, corDestaque }) => (
    <View style={styles.containerBotoes}>
      {opcoes.map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.botaoOpcao,
            selecionado === item && { backgroundColor: corDestaque, borderColor: corDestaque }
          ]}
          onPress={() => setSelecionado(item)}
        >
          <Text style={[styles.textoOpcao, selecionado === item && { color: '#fff' }]}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        
        <Text style={styles.titulo}>FastFood Delivery 🍟</Text>

        <View style={[styles.card, { borderTopColor: '#e67e22' }]}>
          <Text style={styles.label}>1. Escolha seu Lanche:</Text>
          <Image source={{ uri: cardapio[produto].img }} style={styles.imagem} />
          <Seletor 
            opcoes={['Hambúrguer', 'Pizza', 'Hot Dog']} 
            selecionado={produto} 
            setSelecionado={setProduto} 
            corDestaque="#e67e22" 
          />
        </View>

        <View style={[styles.card, { borderTopColor: '#3498db' }]}>
          <Text style={styles.label}>2. Escolha sua Bebida:</Text>
          <Image source={{ uri: cardapio[bebida].img }} style={styles.imagem} />
          <Seletor 
            opcoes={['Refrigerante', 'Suco', 'Água']} 
            selecionado={bebida} 
            setSelecionado={setBebida} 
            corDestaque="#3498db" 
          />
        </View>

        <View style={styles.areaResumo}>
          <Text style={styles.labelResumo}>Seu Pedido:</Text>
          <Text style={styles.textoPedido}>{produto} + {bebida}</Text>
          <Text style={styles.precoTotal}>R$ {total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity style={styles.botaoConfirmar} onPress={confirmarPedido}>
          <Text style={styles.textoBotaoConfirmar}>CONFIRMAR PEDIDO</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F9FA' },
  container: { padding: 20 },
  titulo: { 
    fontSize: 28, fontWeight: 'bold', textAlign: 'center', 
    marginBottom: 25, color: '#2C3E50', marginTop: 10 
  },
  card: { 
    backgroundColor: '#FFF', borderRadius: 15, padding: 15, marginBottom: 20,
    borderTopWidth: 6, shadowColor: '#000', shadowOpacity: 0.1, 
    shadowRadius: 10, elevation: 5 
  },
  label: { fontSize: 18, fontWeight: 'bold', color: '#34495E', marginBottom: 15 },
  imagem: { width: 90, height: 90, alignSelf: 'center', marginBottom: 15 },
  containerBotoes: { flexDirection: 'row', justifyContent: 'space-between' },
  botaoOpcao: { 
    flex: 1, paddingVertical: 10, marginHorizontal: 3, borderWidth: 1, 
    borderColor: '#BDC3C7', borderRadius: 10, alignItems: 'center' 
  },
  textoOpcao: { fontSize: 13, fontWeight: '600', color: '#7F8C8D' },
  areaResumo: { 
    alignItems: 'center', padding: 20, backgroundColor: '#ECF0F1', 
    borderRadius: 15, marginBottom: 20, borderStyle: 'dashed', borderWidth: 1, borderColor: '#BDC3C7'
  },
  labelResumo: { fontSize: 14, color: '#95A5A6', textTransform: 'uppercase' },
  textoPedido: { fontSize: 18, fontWeight: 'bold', color: '#2C3E50', marginVertical: 5 },
  precoTotal: { fontSize: 32, fontWeight: 'bold', color: '#27AE60' },
  botaoConfirmar: { 
    backgroundColor: '#27AE60', padding: 20, borderRadius: 15, 
    alignItems: 'center', shadowColor: '#27AE60', shadowOpacity: 0.3, shadowRadius: 10, elevation: 5
  },
  textoBotaoConfirmar: { color: '#FFF', fontSize: 20, fontWeight: 'bold' }
});

export default App;
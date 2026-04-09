import React from 'react';
import { View } from 'react-native';
import CartaoTarefa from './components/CartaoTarefa';

export default function App() {
  return (
    <View>
      <CartaoTarefa
        titulo="Estudar React Native"
        categoria="Estudo"
        prazo="10/04/2026"
        concluida={false}
      />
    </View>
  );
}

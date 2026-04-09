import React from 'react';
import { View, Text, Button, Alert } from 'react-native';

export default function CartaoTarefa(props) {

  function mostrar() {
    Alert.alert(
      "Detalhes",
      "Título: " + props.titulo + "\nPrazo: " + props.prazo
    );
  }

  return (
    <View>
      <Text>Título: {props.titulo}</Text>
      <Text>Categoria: {props.categoria}</Text>
      <Text>Prazo: {props.prazo}</Text>

      <Text style={{ color: props.concluida ? 'green' : 'red' }}>
        {props.concluida ? "Concluída" : "Pendente"}
      </Text>

      <Button title="Ver Detalhes" onPress={mostrar} />
    </View>
  );
}
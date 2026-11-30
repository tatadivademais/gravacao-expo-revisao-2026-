import { StyleSheet, View, Alert, Text } from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { Button, ButtonText } from '@/components/ui/button';
import { useState } from 'react';


export default function App() {
  const URL_BASE = "https://api.food-info.org/api/v1"
  const [data, setData] = useState(null);

const getData = async () => {
  try {
    const response = await fetch(URL_BASE + 'openapi.json');
    if (!response.ok) {
      Alert.alert('Alimentos', 'Não retornou resposta');
      return;
    }
    const result = await response.json();
    setData(result);
  } catch (error) {
    Alert.alert('Alimentos', error.message);
  }
}

const clearData = () => {
  setData('Nenhum dado');
}

return (
    
    <GluestackUIProvider mode="dark">
      <View style={styles.container}>
        <Text>Aula</Text>
        <Text style={styles.negrito}>DDM I - 2026</Text>
        <Text>{data}</Text>
        <Button variant='outline' size="default" onPress={getData}>
       <ButtonText className="text-black">Solicitar Dados</ButtonText> 
        </Button>
        <Button variant='outline' size="default" onPress={getData}>
       <ButtonText className="text-black">Limpar Dados</ButtonText> 
       </Button>
    </View>
    </GluestackUIProvider>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

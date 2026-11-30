import {
  Alert,
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

import { Button, ButtonText } from '../components/ui/button';
import { useState } from 'react';

export default function App() {
  const URL_BASE = 'https://ws.audioscrobbler.com/2.0/';

  const [data, setData] = useState(null);
  const [musica, setMusica] = useState('');
  const [loading, setLoading] = useState(false);

  // BUSCAR MÚSICAS
  const getData = async () => {
    if (musica.trim() === '') {
      Alert.alert('Atenção', 'Digite o nome de uma música!');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        URL_BASE +
          `?method=track.search&track=${encodeURIComponent(musica)}&api_key=45266debcc628ca5f330447659f2bddc&format=json`
      );

      if (!response.ok) {
        Alert.alert('Música', 'Erro ao carregar os dados');
        return;
      }

      const result = await response.json();

      if (result.error) {
        Alert.alert('Música', result.message);
        return;
      }

      setData(result.results.trackmatches.track);

    } catch (error) {
      Alert.alert('Música', error.message);
    } finally {
      setLoading(false);
    }
  };

  // LIMPAR RESULTADOS
  const clearData = () => {
    setData(null);
    setMusica('');
  };

  return (
    <GluestackUIProvider mode="dark">
      <View style={styles.container}>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* CABEÇALHO */}
          <View style={styles.header}>
            <Text style={styles.icone}>♫</Text>

            <Text style={styles.titulo}>
              Music<Text style={styles.destaque}>Search</Text>
            </Text>

            <Text style={styles.subtitulo}>
              PESQUISA MUSICAL
            </Text>

            <Text style={styles.disciplina}>
              Descubra suas músicas favoritas
            </Text>
          </View>

          {/* CARD DE PESQUISA */}
          <View style={styles.cardPesquisa}>

            <Text style={styles.cardTitulo}>
              Descubra músicas
            </Text>

            <Text style={styles.descricao}>
              Digite o nome de uma música para pesquisar
              informações utilizando a API do Last.fm.
            </Text>

            {/* CAMPO DE TEXTO */}
            <Text style={styles.label}>
              Nome da música
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Ex: Imagine, Yellow, Perfect..."
              placeholderTextColor="#887b9c"
              value={musica}
              onChangeText={setMusica}
              autoCapitalize="none"
              returnKeyType="search"
              onSubmitEditing={getData}
            />

            {/* BOTÃO PESQUISAR */}
            <Button
              variant="solid"
              size="xl"
              onPress={getData}
              className="bg-purple-600"
              disabled={loading}
            >
              <ButtonText className="text-white font-bold">
                Pesquisar
              </ButtonText>
            </Button>

            <View style={{ height: 12 }} />

            {/* BOTÃO LIMPAR */}
            <Button
              variant="outline"
              size="xl"
              onPress={clearData}
              className="border-purple-500"
            >
              <ButtonText className="text-purple-300">
                Limpar 
              </ButtonText>
            </Button>

          </View>

          {/* CARREGAMENTO */}
          {loading && (
            <View style={styles.carregando}>
              <ActivityIndicator
                size="large"
                color="#a855f7"
              />

              <Text style={styles.textoCarregando}>
                Buscando músicas...
              </Text>
            </View>
          )}

          {/* RESULTADOS */}
          {data !== null && !loading && (
            <View style={styles.resultados}>

              <Text style={styles.resultadoTitulo}>
                Resultados encontrados
              </Text>

              {data.length > 0 ? (
                data.map((element, index) => (
                  <View style={styles.cardMusica} key={index}>

                    <View style={styles.numero}>
                      <Text style={styles.numeroTexto}>
                        {index + 1}
                      </Text>
                    </View>

                    <View style={styles.dadosMusica}>
                      <Text style={styles.nomeMusica}>
                        {element.name}
                      </Text>

                      <Text style={styles.artista}>
                        {element.artist}
                      </Text>
                    </View>

                    <Text style={styles.nota}>
                      ♫
                    </Text>

                  </View>
                ))
              ) : (
                <Text style={styles.semResultados}>
                  Nenhuma música encontrada.
                </Text>
              )}

            </View>
          )}

          {/* RODAPÉ */}
          <Text style={styles.rodape}>
            Desenvolvido para DDM I - 2026
          </Text>

        </ScrollView>
      </View>
    </GluestackUIProvider>
  );
}

// ESTILIZAÇÃO
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#0f0b1a',
  },

  scroll: {
    flexGrow: 1,
    padding: 22,
    paddingTop: 65,
    paddingBottom: 35,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  icone: {
    fontSize: 55,
    color: '#a855f7',
    marginBottom: 8,
  },

  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  destaque: {
    color: '#a855f7',
  },

  subtitulo: {
    color: '#a855f7',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginTop: 12,
  },

  disciplina: {
    color: '#aaa0bb',
    fontSize: 14,
    marginTop: 5,
  },

  cardPesquisa: {
    backgroundColor: '#1d1630',
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#38264f',
  },

  cardTitulo: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  descricao: {
    color: '#b9aecb',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 22,
  },

  label: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#2b2040',
    borderWidth: 1,
    borderColor: '#a855f7',
    borderRadius: 12,
    padding: 15,
    color: '#ffffff',
    fontSize: 15,
    marginBottom: 22,
  },

  carregando: {
    alignItems: 'center',
    marginTop: 30,
  },

  textoCarregando: {
    color: '#c084fc',
    marginTop: 12,
  },

  resultados: {
    marginTop: 30,
  },

  resultadoTitulo: {
    color: '#ffffff',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  cardMusica: {
    backgroundColor: '#1d1630',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#38264f',
  },

  numero: {
    width: 38,
    height: 38,
    backgroundColor: '#392453',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  numeroTexto: {
    color: '#c084fc',
    fontWeight: 'bold',
    fontSize: 16,
  },

  dadosMusica: {
    flex: 1,
  },

  nomeMusica: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },

  artista: {
    color: '#a99bbd',
    fontSize: 13,
    marginTop: 5,
  },

  nota: {
    color: '#a855f7',
    fontSize: 24,
    marginLeft: 8,
  },

  semResultados: {
    color: '#b9aecb',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 15,
  },

  rodape: {
    color: '#71677e',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 35,
  },

});
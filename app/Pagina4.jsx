import {
  Alert,
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  TextInput,
  StatusBar,
  Pressable,
} from 'react-native';

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

import { Button, ButtonText } from '../components/ui/button';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function App() {
  const router = useRouter();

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

      const tracks = result.results?.trackmatches?.track;

      setData(
        Array.isArray(tracks)
          ? tracks
          : tracks
            ? [tracks]
            : []
      );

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
        <StatusBar barStyle="light-content" backgroundColor="#090711" />

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* BOTÃO VOLTAR */}
          <Pressable
            onPress={() => router.push('/Pagina1')}
            style={styles.botaoVoltar}
          >
            <Text style={styles.textoVoltar}>
              Voltar
            </Text>
          </Pressable>

          {/* CABEÇALHO */}
          <View style={styles.topo}>
            <View style={styles.topoLinha}>
              <View>
                <Text style={styles.pequenoTitulo}>
                  SEU UNIVERSO MUSICAL
                </Text>

                <Text style={styles.titulo}>
                  Music<Text style={styles.tituloRoxo}>Search.</Text>
                </Text>
              </View>

              <View style={styles.iconeTopo}>
                <Text style={styles.iconeTopoTexto}>♫</Text>
              </View>
            </View>

            <Text style={styles.subtitulo}>
              Encontre sons, descubra artistas e explore novas músicas.
            </Text>
          </View>

          {/* DESTAQUE */}
          <View style={styles.banner}>
            <View style={styles.bannerDecoracao}>
              <Text style={styles.bannerNota}>♫</Text>
            </View>

            <Text style={styles.bannerEtiqueta}>
              EXPLORE SEM LIMITES
            </Text>

            <Text style={styles.bannerTitulo}>
              Sua próxima música favorita está aqui.
            </Text>

            <Text style={styles.bannerDescricao}>
              Pesquise uma faixa e descubra informações sobre ela.
            </Text>

            <View style={styles.bolinhas}>
              <View style={styles.bolinhaAtiva} />
              <View style={styles.bolinha} />
              <View style={styles.bolinha} />
            </View>
          </View>

          {/* PESQUISA */}
          <View style={styles.cardPesquisa}>
            <View style={styles.tituloSecao}>
              <View style={styles.linhaRoxa} />
              <Text style={styles.cardTitulo}>Buscar música</Text>
            </View>

            <Text style={styles.descricao}>
              O que você está com vontade de ouvir?
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.lupa}>⌕</Text>

              <TextInput
                style={styles.input}
                placeholder="Digite o nome da música..."
                placeholderTextColor="#827A95"
                value={musica}
                onChangeText={setMusica}
                autoCapitalize="none"
                returnKeyType="search"
                onSubmitEditing={getData}
              />
            </View>

            <View style={styles.botaoPesquisar}>
              <Button
                variant="solid"
                size="xl"
                onPress={getData}
                className="bg-purple-600"
                disabled={loading}
              >
                <ButtonText className="text-white font-bold">
                  {loading ? 'Pesquisando...' : '⌕  Pesquisar músicas'}
                </ButtonText>
              </Button>
            </View>

            <Button
              variant="outline"
              size="lg"
              onPress={clearData}
              className="border-purple-500"
            >
              <ButtonText className="text-purple-300">
                Limpar pesquisa
              </ButtonText>
            </Button>
          </View>

          {/* CARREGAMENTO */}
          {loading && (
            <View style={styles.carregando}>
              <ActivityIndicator size="large" color="#B66AFF" />

              <Text style={styles.textoCarregando}>
                Procurando suas músicas...
              </Text>
            </View>
          )}

          {/* RESULTADOS */}
          {data !== null && !loading && (
            <View style={styles.resultados}>
              <View style={styles.resultadoCabecalho}>
                <View>
                  <Text style={styles.resultadoPequeno}>
                    SUA PESQUISA
                  </Text>

                  <Text style={styles.resultadoTitulo}>
                    Resultados
                  </Text>
                </View>

                <View style={styles.contador}>
                  <Text style={styles.contadorTexto}>
                    {data.length}
                  </Text>
                </View>
              </View>

              {data.length > 0 ? (
                data.map((element, index) => (
                  <View style={styles.cardMusica} key={index}>
                    <View style={styles.capaMusica}>
                      <Text style={styles.capaTexto}>♫</Text>
                    </View>

                    <View style={styles.dadosMusica}>
                      <Text style={styles.nomeMusica} numberOfLines={2}>
                        {element.name}
                      </Text>

                      <Text style={styles.artista} numberOfLines={1}>
                        {element.artist}
                      </Text>

                      <Text style={styles.tipoMusica}>
                        FAIXA MUSICAL
                      </Text>
                    </View>

                    <View style={styles.iconeMusica}>
                      <Text style={styles.nota}>♪</Text>
                    </View>
                  </View>
                ))
              ) : (
                <View style={styles.vazio}>
                  <Text style={styles.vazioIcone}>♫</Text>

                  <Text style={styles.vazioTitulo}>
                    Nenhuma música encontrada
                  </Text>

                  <Text style={styles.semResultados}>
                    Tente pesquisar com outro nome.
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* ESTADO INICIAL */}
          {data === null && !loading && (
            <View style={styles.inicial}>
              <Text style={styles.inicialIcone}>♪</Text>

              <Text style={styles.inicialTitulo}>
                Pronto para descobrir?
              </Text>

              <Text style={styles.inicialTexto}>
                Seus resultados aparecerão aqui depois da pesquisa.
              </Text>
            </View>
          )}

          {/* RODAPÉ */}
          <View style={styles.rodape}>
            <View style={styles.rodapeLinha} />

            <Text style={styles.rodapeLogo}>
              MUSIC<Text style={styles.rodapeRoxo}>SEARCH</Text>
            </Text>

            <Text style={styles.rodapeTexto}>
              Desenvolvido para DDM I • 2026
            </Text>

            <Text style={styles.credito}>
              Feito com ♡ e muita música
            </Text>
          </View>

        </ScrollView>
      </View>
    </GluestackUIProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090711',
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 21,
    paddingTop: 58,
    paddingBottom: 35,
  },

  botaoVoltar: {
    backgroundColor: '#241438',
    borderWidth: 1,
    borderColor: '#59318A',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
    marginBottom: 25,
  },

  textoVoltar: {
    color: '#C084FC',
    fontWeight: 'bold',
    fontSize: 13,
  },

  topo: {
    marginBottom: 25,
  },

  topoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  pequenoTitulo: {
    color: '#A78BFA',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 8,
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1.5,
  },

  tituloRoxo: {
    color: '#B66AFF',
  },

  iconeTopo: {
    width: 53,
    height: 53,
    borderRadius: 18,
    backgroundColor: '#241438',
    borderWidth: 1,
    borderColor: '#59318A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconeTopoTexto: {
    color: '#C084FC',
    fontSize: 32,
  },

  subtitulo: {
    color: '#A49AAF',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },

  banner: {
    backgroundColor: '#5425A0',
    borderRadius: 25,
    padding: 23,
    marginBottom: 25,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#8652D1',
  },

  bannerDecoracao: {
    position: 'absolute',
    right: 12,
    top: 15,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.09)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  bannerNota: {
    fontSize: 78,
    color: 'rgba(255,255,255,0.28)',
  },

  bannerEtiqueta: {
    color: '#E9D5FF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 13,
  },

  bannerTitulo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 32,
    maxWidth: '85%',
  },

  bannerDescricao: {
    color: '#E9D5FF',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
    maxWidth: '85%',
  },

  bolinhas: {
    flexDirection: 'row',
    marginTop: 22,
    alignItems: 'center',
  },

  bolinhaAtiva: {
    width: 22,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    marginRight: 6,
  },

  bolinha: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#BCA0E9',
    marginRight: 6,
  },

  cardPesquisa: {
    backgroundColor: '#15111F',
    padding: 20,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: '#30223F',
  },

  tituloSecao: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 9,
  },

  linhaRoxa: {
    width: 4,
    height: 23,
    borderRadius: 5,
    backgroundColor: '#B66AFF',
    marginRight: 10,
  },

  cardTitulo: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },

  descricao: {
    color: '#A49AAF',
    fontSize: 13,
    marginBottom: 19,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#211A2E',
    borderWidth: 1,
    borderColor: '#48305F',
    borderRadius: 15,
    paddingHorizontal: 14,
    marginBottom: 17,
  },

  lupa: {
    color: '#C084FC',
    fontSize: 29,
    marginRight: 9,
  },

  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    paddingVertical: 16,
  },

  botaoPesquisar: {
    marginBottom: 12,
  },

  carregando: {
    alignItems: 'center',
    backgroundColor: '#15111F',
    borderRadius: 20,
    padding: 25,
    marginTop: 25,
  },

  textoCarregando: {
    color: '#C084FC',
    marginTop: 13,
    fontSize: 13,
  },

  resultados: {
    marginTop: 30,
  },

  resultadoCabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17,
  },

  resultadoPequeno: {
    color: '#A78BFA',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  resultadoTitulo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    marginTop: 4,
  },

  contador: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: '#382052',
    alignItems: 'center',
    justifyContent: 'center',
  },

  contadorTexto: {
    color: '#D8B4FE',
    fontSize: 16,
    fontWeight: 'bold',
  },

  cardMusica: {
    backgroundColor: '#171321',
    borderRadius: 18,
    padding: 13,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#30243F',
  },

  capaMusica: {
    width: 57,
    height: 57,
    borderRadius: 15,
    backgroundColor: '#382052',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  capaTexto: {
    color: '#D8B4FE',
    fontSize: 32,
  },

  dadosMusica: {
    flex: 1,
  },

  nomeMusica: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  artista: {
    color: '#B9A8CD',
    fontSize: 12,
    marginTop: 5,
  },

  tipoMusica: {
    color: '#A78BFA',
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginTop: 6,
  },

  iconeMusica: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#291A3B',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },

  nota: {
    color: '#C084FC',
    fontSize: 22,
  },

  vazio: {
    backgroundColor: '#171321',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
  },

  vazioIcone: {
    color: '#B66AFF',
    fontSize: 40,
    marginBottom: 10,
  },

  vazioTitulo: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  semResultados: {
    color: '#A49AAF',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },

  inicial: {
    alignItems: 'center',
    padding: 25,
    marginTop: 20,
    backgroundColor: '#15111F',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#30223F',
  },

  inicialIcone: {
    color: '#A855F7',
    fontSize: 43,
    marginBottom: 10,
  },

  inicialTitulo: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  inicialTexto: {
    color: '#A49AAF',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 8,
  },

  rodape: {
    alignItems: 'center',
    marginTop: 38,
  },

  rodapeLinha: {
    height: 1,
    backgroundColor: '#30223F',
    width: '100%',
    marginBottom: 22,
  },

  rodapeLogo: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 2,
  },

  rodapeRoxo: {
    color: '#B66AFF',
  },

  rodapeTexto: {
    color: '#81758F',
    fontSize: 11,
    marginTop: 9,
  },

  credito: {
    color: '#665A75',
    fontSize: 10,
    marginTop: 6,
  },
});
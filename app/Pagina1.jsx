import { Box } from '@/components/ui/box';
import { Text, Pressable, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';

export default function Pagina1() {
  const router = useRouter();

  return (
    <Box className="flex-1 bg-[#090711] px-6 pt-16">
      <StatusBar barStyle="light-content" backgroundColor="#090711" />

      {/* CABEÇALHO */}
     <Box className="mb-12">
  <Text className="text-purple-400 text-xs font-bold tracking-[3px] mb-2">
    SEU UNIVERSO MUSICAL
  </Text>

  <Text className="text-white text-4xl font-black">
    Music<Text className="text-purple-400">Search.</Text>
  </Text>

  <Text className="text-gray-500 text-sm mt-2">
    Descubra, explore e curta músicas.
  </Text>
</Box>

      {/* CONTEÚDO PRINCIPAL */}
      <Box className="flex-1 justify-center pb-10">
        <Box className="items-center mb-10">
          <Text className="text-purple-400 text-xs font-bold tracking-[4px] mb-4">
            
          </Text>

          <Text className="text-white text-4xl font-black text-center leading-tight">
            Sua música.
          </Text>

          <Text className="text-purple-400 text-4xl font-black text-center leading-tight">
            Seu universo.
          </Text>

          <Text className="text-gray-400 text-sm text-center leading-6 mt-5 px-3">
            Explore músicas, encontre artistas e descubra novas possibilidades
            através da música.
          </Text>
        </Box>

        {/* BOTÃO PÁGINA 4 */}
        <Pressable
          onPress={() => router.push('/Pagina4')}
          className="bg-purple-600 rounded-2xl py-5 px-5 flex-row items-center justify-center mb-4"
          style={styles.botao}
        >
          <Text className="text-white text-lg mr-3"></Text>
          <Text className="text-white font-bold text-base">
            Explorar músicas
          </Text>
          <Text className="text-white text-lg ml-3"></Text>
        </Pressable>

        {/* BOTÃO PÁGINA 2 */}
        <Pressable
          onPress={() => router.push('/Pagina2')}
          className="bg-purple-600 rounded-2xl py-5 px-5 flex-row items-center justify-center mb-4"
          style={styles.botao}
        >
          <Text className="text-white text-lg mr-3"></Text>
          <Text className="text-white font-bold text-base">
            Minhas curtidas
          </Text>
          <Text className="text-white text-lg ml-3"></Text>
        </Pressable>

        {/* BOTÃO PÁGINA 3 */}
        <Pressable
          onPress={() => router.push('/Pagina3')}
          className="bg-purple-600 rounded-2xl py-5 px-5 flex-row items-center justify-center"
          style={styles.botao}
        >
          <Text className="text-white text-lg mr-3"></Text>
          <Text className="text-white font-bold text-base">
            Minha biblioteca
          </Text>
          <Text className="text-white text-lg ml-3"></Text>
        </Pressable>

        <Text className="text-gray-600 text-xs text-center mt-5">
          Encontre sua próxima música favorita.
        </Text>
      </Box>

      {/* RODAPÉ */}
      <Box className="items-center pb-5">
        <Box className="h-px bg-[#30223F] w-full mb-5" />

        <Text className="text-gray-600 text-xs mt-2">
          Desenvolvido para DDM I • 2026
        </Text>
      </Box>
    </Box>
  );
}

const styles = {
  botao: {
    shadowColor: '#9333EA',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
};
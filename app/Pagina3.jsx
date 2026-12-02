import { Box } from '@/components/ui/box';
import { Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function Pagina3() {
  const router = useRouter();

  return (
    <Box className="flex-1 bg-[#090711]">
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 64,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >

        {/* BOTÃO VOLTAR */}
        <Pressable
          onPress={() => router.push('/Pagina1')}
          className="bg-[#241438] border border-[#59318A] rounded-xl py-3 px-4 mb-6 self-start"
        >
          <Text className="text-purple-300 font-bold">
            Voltar
          </Text>
        </Pressable>

        {/* CABEÇALHO */}
        <Text className="text-purple-400 text-xs font-bold tracking-[3px]">
          SUA MÚSICA
        </Text>

        <Text className="text-white text-3xl font-extrabold mt-2 mb-8">
          Sua biblioteca
        </Text>

        {/* OPÇÕES */}
        <Box className="flex-row justify-between mb-5">

          <Box className="bg-[#171321] border border-[#30243F] rounded-2xl p-5 w-[48%]">
            <Text className="text-3xl">🎵</Text>

            <Text className="text-white font-bold text-lg mt-4">
              Playlists
            </Text>

            <Text className="text-gray-400 text-sm mt-1">
              8 playlists
            </Text>
          </Box>

          <Box className="bg-[#171321] border border-[#30243F] rounded-2xl p-5 w-[48%]">
            <Text className="text-3xl">💿</Text>

            <Text className="text-white font-bold text-lg mt-4">
              Álbuns
            </Text>

            <Text className="text-gray-400 text-sm mt-1">
              12 álbuns
            </Text>
          </Box>

        </Box>

        {/* ARTISTAS */}
        <Text className="text-white text-xl font-bold mt-5 mb-4">
          Artistas favoritos
        </Text>

        {/* ARTISTA 1 */}
        <Box className="flex-row items-center bg-[#171321] border border-[#30243F] rounded-2xl p-4 mb-3">

          <Box className="bg-purple-600 w-12 h-12 rounded-full items-center justify-center">
            <Text className="text-white text-lg">A</Text>
          </Box>

          <Box className="ml-4">
            <Text className="text-white font-bold">
              Beyoncé
            </Text>

            <Text className="text-gray-400 text-sm">
              Artista
            </Text>
          </Box>

        </Box>

        {/* ARTISTA 2 */}
        <Box className="flex-row items-center bg-[#171321] border border-[#30243F] rounded-2xl p-4">

          <Box className="bg-pink-600 w-12 h-12 rounded-full items-center justify-center">
            <Text className="text-white text-lg">L</Text>
          </Box>

          <Box className="ml-4">
            <Text className="text-white font-bold">
              Charlie Brown Jr.
            </Text>

            <Text className="text-gray-400 text-sm">
              Artista
            </Text>
          </Box>

        </Box>

      </ScrollView>
    </Box>
  );
}
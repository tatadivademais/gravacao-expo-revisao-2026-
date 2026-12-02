import { Text, ScrollView, Pressable } from 'react-native';
import { Box } from '@/components/ui/box';
import { useRouter } from 'expo-router';

export default function Pagina2() {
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
            ← Voltar
          </Text>
        </Pressable>

        {/* CABEÇALHO */}
        <Text className="text-purple-400 text-xs font-bold tracking-[3px]">
          SUA COLEÇÃO
        </Text>

        <Text className="text-white text-3xl font-extrabold mt-2 mb-8">
          Músicas curtidas
        </Text>

        {/* DESTAQUE */}
        <Box className="bg-[#5425A0] rounded-3xl p-6 mb-8">
          <Text className="text-white text-5xl">♫</Text>

          <Text className="text-white text-2xl font-extrabold mt-5">
            Suas favoritas
          </Text>

          <Text className="text-purple-100 mt-1">
            24 músicas
          </Text>
        </Box>

        {/* LISTA DE MÚSICAS */}
        <Text className="text-white text-xl font-bold mb-5">
          Suas músicas
        </Text>

        {/* MÚSICA 1 */}
        <Box className="flex-row items-center bg-[#171321] border border-[#30243F] rounded-2xl p-4 mb-4">

          <Box className="bg-orange-500 w-14 h-14 rounded-xl items-center justify-center">
            <Text className="text-2xl">🎶</Text>
          </Box>

          <Box className="ml-4 flex-1">
            <Text className="text-white font-bold">
              BACKSTAGE
            </Text>

            <Text className="text-gray-400 text-sm mt-1">
              Matuê
            </Text>
          </Box>

          <Text className="text-pink-500 text-xl">♥</Text>
        </Box>

        {/* MÚSICA 2 */}
        <Box className="flex-row items-center bg-[#171321] border border-[#30243F] rounded-2xl p-4 mb-4">

          <Box className="bg-indigo-500 w-14 h-14 rounded-xl items-center justify-center">
            <Text className="text-2xl">🎹</Text>
          </Box>

          <Box className="ml-4 flex-1">
            <Text className="text-white font-bold">
              Pilantra e Meio
            </Text>

            <Text className="text-gray-400 text-sm mt-1">
              Eric Land e Nathanzinho Lima
            </Text>
          </Box>

          <Text className="text-pink-500 text-xl">♥</Text>
        </Box>

      </ScrollView>
    </Box>
  );
}
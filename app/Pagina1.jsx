import { Box } from '@/components/ui/box';
import { Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function Pagina1() {
  const router = useRouter();

  return (
    <Box className="flex-1 bg-[#0F0F12] px-6 pt-16">

      {/* Cabeçalho */}
      <Box className="mb-8">
        <Text className="text-gray-400 text-sm">
          BOM DIA 
        </Text>

        <Text className="text-white text-3xl font-extrabold mt-1">
          Descubra músicas
        </Text>
      </Box>

      {/* Destaque */}
      <Box className="bg-[#7C3AED] rounded-3xl p-6 mb-8">
        <Text className="text-purple-200 text-sm font-bold">
          TOCANDO AGORA
        </Text>

        <Text className="text-white text-2xl font-extrabold mt-3">
          We Will Not Be Lovers
        </Text>

        <Text className="text-purple-200 mt-1">
          The Waterboys
        </Text>

        <Box className="bg-white rounded-full w-14 h-14 items-center justify-center mt-6">
          <Text className="text-[#7C3AED] text-xl">
            ▶
          </Text>
        </Box>
      </Box>

      {/* Título */}
      <Box className="flex-row justify-between items-center mb-4">
        <Text className="text-white text-xl font-bold">
          Recomendados
        </Text>

        <Text className="text-purple-400 text-sm">
          Ver tudo
        </Text>
      </Box>

      {/* Músicas */}
      <Box className="bg-[#19191F] rounded-2xl p-4 mb-3 flex-row items-center">
        <Box className="bg-pink-500 w-14 h-14 rounded-xl items-center justify-center">
          <Text className="text-2xl">🎵</Text>
        </Box>

        <Box className="ml-4 flex-1">
          <Text className="text-white font-bold">
            Midnight Sun
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
            Zara Larsson
          </Text>
        </Box>

        <Text className="text-gray-400 text-xl">
          ⋮
        </Text>
      </Box>

      <Box className="bg-[#19191F] rounded-2xl p-4 flex-row items-center">
        <Box className="bg-blue-500 w-14 h-14 rounded-xl items-center justify-center">
          <Text className="text-2xl">🎧</Text>
        </Box>

        <Box className="ml-4 flex-1">
          <Text className="text-white font-bold">
            Universo
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
             BK' e JXNV$
          </Text>
        </Box>

        <Text className="text-gray-400 text-xl">
          ⋮
        </Text>
      </Box>

    </Box>
  );
}
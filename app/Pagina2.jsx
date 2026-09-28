import { Text } from 'react-native';
import { Box } from '@/components/ui/box';
import { useRouter } from 'expo-router';

export default function Pagina2() {
  const router = useRouter();

  return (
    <Box className="flex-1 bg-[#0F0F12] px-6 pt-16">

      <Text className="text-gray-400 text-sm">
        SUA COLEÇÃO
      </Text>

      <Text className="text-white text-3xl font-extrabold mt-1 mb-8">
        Músicas curtidas
      </Text>

      {/* Playlist de curtidas */}
      <Box className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-6 mb-8">
  <Text className="text-white text-5xl">
    ♫
  </Text>

        <Text className="text-white text-2xl font-extrabold mt-5">
          Suas favoritas
        </Text>

        <Text className="text-purple-100 mt-1">
          24 músicas
        </Text>
      </Box>

      <Text className="text-white text-xl font-bold mb-4">
        Suas músicas
      </Text>

      <Box className="flex-row items-center mb-5">
        <Box className="bg-orange-500 w-14 h-14 rounded-xl items-center justify-center">
          <Text className="text-2xl">🎶</Text>
        </Box>

        <Box className="ml-4 flex-1">
          <Text className="text-white font-bold">
            BACKSTAGE
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
            Matuê
          </Text>
        </Box>

        <Text className="text-pink-500 text-xl">
          ♥
        </Text>
      </Box>

      <Box className="flex-row items-center mb-5">
        <Box className="bg-indigo-500 w-14 h-14 rounded-xl items-center justify-center">
          <Text className="text-2xl">🎹</Text>
        </Box>

        <Box className="ml-4 flex-1">
          <Text className="text-white font-bold">
            Pilantra e Meio
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
            Eric Land e Nathanzinho Lima
          </Text>
        </Box>

        <Text className="text-pink-500 text-xl">
          ♥
        </Text>
      </Box>

    </Box>
  );
}


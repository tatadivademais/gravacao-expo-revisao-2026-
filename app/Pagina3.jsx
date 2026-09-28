import { Box } from '@/components/ui/box';
import { Text } from 'react-native';

export default function Pagina3() {
  return (
    <Box className="flex-1 bg-[#0F0F12] px-6 pt-16">

      <Text className="text-gray-400 text-sm">
        SUA MÚSICA
      </Text>

      <Text className="text-white text-3xl font-extrabold mt-1 mb-8">
        Sua biblioteca
      </Text>

      {/* Opções */}
      <Box className="flex-row justify-between mb-5">

        <Box className="bg-[#19191F] rounded-2xl p-5 w-[48%]">
          <Text className="text-3xl">
            🎵
          </Text>

          <Text className="text-white font-bold text-lg mt-4">
            Playlists
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
            8 playlists
          </Text>
        </Box>

        <Box className="bg-[#19191F] rounded-2xl p-5 w-[48%]">
          <Text className="text-3xl">
            💿
          </Text>

          <Text className="text-white font-bold text-lg mt-4">
            Álbuns
          </Text>

          <Text className="text-gray-500 text-sm mt-1">
            12 álbuns
          </Text>
        </Box>

      </Box>

      {/* Artistas */}
      <Text className="text-white text-xl font-bold mt-5 mb-4">
        Artistas favoritos
      </Text>

      <Box className="flex-row items-center bg-[#19191F] rounded-2xl p-4 mb-3">
        <Box className="bg-purple-600 w-12 h-12 rounded-full items-center justify-center">
          <Text className="text-white text-lg">
            A
          </Text>
        </Box>

        <Box className="ml-4">
          <Text className="text-white font-bold">
            Beyoncé
          </Text>

          <Text className="text-gray-500 text-sm">
            Artista
          </Text>
        </Box>
      </Box>

      <Box className="flex-row items-center bg-[#19191F] rounded-2xl p-4">
        <Box className="bg-pink-600 w-12 h-12 rounded-full items-center justify-center">
          <Text className="text-white text-lg">
            L
          </Text>
        </Box>

        <Box className="ml-4">
          <Text className="text-white font-bold">
            Charlie Brown Jr.
          </Text>

          <Text className="text-gray-500 text-sm">
            Artista
          </Text>
        </Box>
      </Box>

    </Box>
  );
}




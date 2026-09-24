import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';

export default function Pagina1() {
  return (
    <Box className="flex-1 bg-white px-6 pt-12">

      <Text className="text-green-600 text-3xl font-extrabold">
        Mercado 
      </Text>

      <Text className="text-gray-500 text-base mt-2">
        Encontre tudo o que precisa.
      </Text>

      <Box className="bg-gray-100 rounded-xl p-4 mt-8">
        <Text className="text-gray-400">
          🔍 Buscar produto...
        </Text>
      </Box>

      <Text className="text-gray-900 text-xl font-bold mt-8 mb-4">
        Categorias
      </Text>

      <Box className="flex-row justify-between">

        <Box className="bg-green-100 rounded-xl p-4 items-center w-[30%]">
          <Text className="text-3xl">🥦</Text>
          <Text className="text-green-700 font-bold mt-2">
            Frutas
          </Text>
        </Box>

        <Box className="bg-green-100 rounded-xl p-4 items-center w-[30%]">
          <Text className="text-3xl">🥩</Text>
          <Text className="text-green-700 font-bold mt-2">
            Carnes
          </Text>
        </Box>

        <Box className="bg-green-100 rounded-xl p-4 items-center w-[30%]">
          <Text className="text-3xl">🥛</Text>
          <Text className="text-green-700 font-bold mt-2">
            Bebidas
          </Text>
        </Box>

      </Box>

    </Box>
  );
}



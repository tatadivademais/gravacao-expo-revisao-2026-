import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';

export default function Pagina2() {
  return (
    <Box className="flex-1 bg-white px-6 pt-12">

      <Text className="text-green-600 text-3xl font-extrabold">
        Favoritos 
      </Text>

      <Text className="text-gray-500 text-base mt-2">
        Produtos que você gostou.
      </Text>

      <Box className="bg-gray-100 rounded-xl p-5 mt-8">
        <Text className="text-gray-400 text-center">
          Você ainda não adicionou nenhum produto aos favoritos.
        </Text>
      </Box>

    </Box>
  );
}


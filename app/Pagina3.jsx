import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';

export default function Pagina3() {
  return (
    <Box className="flex-1 bg-white px-6 pt-12">

      <Text className="text-green-600 text-3xl font-extrabold">
        Meu Perfil 
      </Text>

      <Text className="text-gray-500 text-base mt-2">
        Gerencie suas informações.
      </Text>

      <Box className="items-center mt-10">

        <Box className="w-24 h-24 rounded-full bg-green-100 items-center justify-center">
          <Text className="text-green-600 text-3xl font-bold">
            U
          </Text>
        </Box>

        <Text className="text-gray-900 text-xl font-bold mt-4">
          Usuário
        </Text>

      </Box>

      <Box className="bg-gray-100 rounded-xl p-5 mt-10">
        <Text className="text-gray-900 font-bold">
          Informações da conta
        </Text>

        <Text className="text-gray-500 mt-2">
          Aqui você poderá editar seus dados.
        </Text>
      </Box>

    </Box>
  );
}




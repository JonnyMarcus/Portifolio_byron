import { useState } from 'react';
import { View, Text, Pressable, Image } from 'react-native';



export default function Index() {

  async function buscaFrase(){

   try{const resposta = await fetch(process.env.EXPO_PUBLIC_API_URL!);
    const  dado = await resposta.json();
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(dado.slip.advice)}&langpair=en|pt-BR`;
    const respostaTraducao = await fetch(url);
    const traducao = await respostaTraducao.json();
    setFrase(traducao.responseData.translatedText);}
    catch{
    setFrase('O biscoito não abriu. Tente de novo.');
    }finally{
    setTimeout(()=>{setTrancada(false)
      setFrase('');
    },5000);
    }

  }
  const [frase , setFrase] = useState('');
  const [trancada, setTrancada] = useState(false);

  function entrar(){
    setTrancada(true);
  }
  const bloquado = trancada !== false;
  const aberto = frase !== '';
  return (
    <View  className="flex-1 items-center justify-center bg-amber-200">
      <Text className="text-5xl font-bold text-white">
         Biscoito da Sorte
      </Text>
      <Text className="text-lg text-amber-900 mt-4">
        Descubra sua sorte hoje!
      </Text>
      <Image
        source={aberto ?  require('../../assets/images/biscoitoAberto.png'): require('../../assets/images/biscoito.png')}
        style={{ width: 300, height: 300, marginTop: 20 }}

      />

      <Pressable  className={`bg-amber-100 border-amber-900 rounded-lg border-2 px-4 py-2 ${bloquado? 'opacity-40' : 'opacity-100'}`}
      disabled={trancada}
      onPress={()=>{
        buscaFrase()
        entrar()
      }}>

        <Text className="text-lg text-amber-900 justify-center text-center px-6">
          Abrir biscoito
        </Text>
      </Pressable>
      <Text className="text-lg text-amber-900 mt-4 text-center px-6">{frase}</Text>
    </View>
  );
}

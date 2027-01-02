import {View, Text, Image, Pressable} from "react-native"
import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react-native";

export default function Home(){

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(()=>{
  if(running){
    intervalRef.current= setInterval(()=>{
      setElapsed((prev)=>prev+10)
    },10)
  };
  return()=>{
    if (intervalRef.current) clearInterval(intervalRef.current);
    };
  },[running]);

  function handleStartStop(){

    setRunning((prev)=> !prev);
  }
  function handleResert(){
    setRunning(false);
    setElapsed(0);
  }

  function formataTimer(ms: number){

  const minutos = Math.floor(ms / 60000);
  const segundos = Math.floor((ms % 60000) / 1000);
  const centesimos = Math.floor((ms % 1000) / 10);

  const mm = String(minutos).padStart(2, "0");
  const ss = String(segundos).padStart(2, "0");
  const cc = String(centesimos).padStart(2, "0");

  return `${mm}:${ss}.${cc}`;

  }

  return(
    <View className="flex-1  gap-4 items-center justify-center bg-blue-700">
      <Image
        source={require('../../assets/images/cronometro.png')}
        style={{ width: 200, height: 200, marginTop: 20 }}
        resizeMode="contain"
      />
      <Text className="text-5xl font-bold text-white">
          {formataTimer(elapsed)}
      </Text>
      <View className="flex-row gap-4 ">
        <Pressable onPress={handleStartStop} className="flex-row items-center gap-2 rounded-full bg-green-600 px-8 py-4">
          {running ? <Pause size={20} color="white" /> : <Play size={20} color="white" />}
           <Text className="text-lg font-semibold text-white">
              {running ? "Parar" : elapsed > 0 ? "Retomar" : "Iniciar"}
           </Text>
        </Pressable>
      <Pressable onPress={handleResert} className="flex-row items-center gap-2 rounded-full bg-zinc-700 px-8 py-4">
          <RotateCcw size={20} color="white" />
          <Text className="text-lg font-semibold text-white">Limpar</Text>
      </Pressable>
      </View>
    </View>
  );
}

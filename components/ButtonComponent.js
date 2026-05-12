import { View } from "react-native"; 
import { Button } from "react-native-paper"; 

export default function ButtonComponent({ valor, pressionado }) {
  return (
    <View style={{ margin: 5 }}>
        <Button 
            maxFontSizeMultiplier={10}
            contentStyle={{ width: 80, height: 80 }}
            mode="contained" 
            onPress={() => pressionado(valor)}
        >
            {valor}
        </Button>
    </View>
  );
}
import React, { useState } from 'react';
import { PaperProvider, MD3LightTheme as DefaultTheme, Text, DataTable } from 'react-native-paper'; // Importamos o tema base
import ButtonComponent from './ButtonComponent';
import { View } from 'react-native';

const theme = {
  ...DefaultTheme
};

export default function CalculadoraComponent() {
  const [valor, setValor] = useState(0);

  const clicar = (valorPressionado) => {
    setValor(valorPressionado); 
    
  };

  return (
    <PaperProvider theme={theme}>
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'flex-end', paddingRight: '10%'}}>
            <Text variant="displayLarge">
                {valor}
            </Text>    
        </View>
        <DataTable.Row  style={{ marginBottom: 35 }}>
            <DataTable.Cell >
                <ButtonComponent 
                    valor="1" 
                    pressionado={clicar} 
                />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="2" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="3" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="+" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row style={{ marginBottom: 35 }}>
            <DataTable.Cell >
                <ButtonComponent 
                    valor="4" 
                    pressionado={clicar} 
                />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="5" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="6" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="-" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row style={{ marginBottom: 35 }}>
            <DataTable.Cell >
                <ButtonComponent 
                    valor="7" 
                    pressionado={clicar} 
                />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="8" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="9" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="C" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
        </DataTable.Row>
        <DataTable.Row style={{ marginBottom: 35 }}>
            <DataTable.Cell>
                <ButtonComponent 
                    valor="0" 
                    pressionado={clicar} 
                />
            </DataTable.Cell>
            <DataTable.Cell>
                    <ButtonComponent 
                        valor="x" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="/" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
            <DataTable.Cell >
                    <ButtonComponent 
                        valor="=" 
                        pressionado={clicar} 
                    />
            </DataTable.Cell>
        </DataTable.Row>
    </PaperProvider>
  );
}
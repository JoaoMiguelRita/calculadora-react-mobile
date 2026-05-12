# Calculadora React Native 🧮📱

Um projeto simples e direto de uma calculadora para Android construída com **React Native**. Este aplicativo foi criado para praticar a criação de componentes, estilização e o gerenciamento de estado (memória) no React.

## 🚀 Funcionalidades

* **Operações Básicas:** Adição (+), Subtração (-), Multiplicação (*) e Divisão (/).
* **Botão Limpar (C):** Zera o visor e a memória da calculadora com facilidade.
* **Interface Amigável:** Teclas grandes e padronizadas, criadas com a biblioteca `react-native-paper`.
* **Código Componentizado:** Uso de componentes reutilizáveis (como o `ButtonComponent`) para manter o código limpo e fácil de expandir.

## 🛠️ Tecnologias Utilizadas

* **[React Native](https://reactnative.dev/):** O framework principal para criar o app mobile.
* **[React Native Paper](https://callstack.github.io/react-native-paper/):** Biblioteca de componentes visuais baseada no Material Design, usada para facilitar a criação dos botões e do tema.
* **React Hooks (`useState`):** Essencial para guardar os números digitados, a operação escolhida e exibir o resultado em tempo real.

## 📂 Estrutura Principal dos Arquivos

* `CalculadoraComponent.js` (ou `App.js`): O coração do app. É onde fica a lógica matemática (calcular, limpar, juntar números) e a montagem da tela inteira.
* `ButtonComponent.js`: O componente visual das teclas. Ele recebe um valor (ex: "1", "2") e avisa a calculadora quando foi clicado.

## 💻 Como rodar o projeto na sua máquina

1. Certifique-se de ter o Node.js instalado.
2. Clone este projeto ou baixe os arquivos para o seu computador.
3. Abra o terminal na pasta do projeto e instale as dependências:
   ```bash
   npm install
   
```
   *(Ou `yarn install` se estiver usando o Yarn).*
4. Inicie o servidor do projeto:
   ```bash
   npx expo start
   
```
   *(Ou `npm start` dependendo de como o seu projeto foi iniciado).*
5. Leia o QR Code com o aplicativo **Expo Go** no seu celular Android, ou pressione `a` no terminal para abrir no emulador Android do seu computador.

---
*Projeto desenvolvido para estudos práticos de React Native.* 💡

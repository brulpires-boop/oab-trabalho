# OAB Trabalho — Aplicativo PWA para a 2ª Fase do 48º Exame da OAB

Aplicativo web progressivo (PWA) desenvolvido em **HTML5, CSS3 e JavaScript puro** para preparação de alto nível na **2ª Fase da OAB em Direito do Trabalho (Padrão FGV)**, projetado para rodar em tela cheia no iPhone sem App Store e com hospedagem 100% gratuita no GitHub Pages.

## 1. Como Publicar Gratuitamente no GitHub Pages

1. Crie uma conta gratuita em [github.com](https://github.com) (caso ainda não tenha).
2. Clique em **New repository** (Novo repositório) e dê o nome `oab-trabalho`. Deixe marcado como **Public** e clique em **Create repository**.
3. Clique em **uploading an existing file** e arraste todo o conteúdo da pasta `oab-trabalho-pwa` (mantendo exatamente as subpastas `css/`, `js/` e `icons/`). Clique em **Commit changes**.
4. No menu superior do repositório, acesse **Settings** > **Pages** (no menu lateral esquerdo).
5. Em **Build and deployment** > **Source**, selecione **Deploy from a branch**.
6. Em **Branch**, escolha `main` e a pasta `/ (root)`, depois clique em **Save**.
7. Aguarde cerca de 1 minuto e atualize a página: o GitHub exibirá a URL pública (ex.: `https://seu-usuario.github.io/oab-trabalho/`). Como todos os caminhos do projeto são relativos (`./`), ele funciona perfeitamente em subdiretórios.

## 2. Como Instalar no iPhone pelo Safari

1. Abra o **Safari** no iPhone e acesse a URL gerada pelo GitHub Pages (não use Chrome ou navegador interno de redes sociais, pois a Apple exige o Safari para instalar PWAs).
2. Aguarde o primeiro carregamento completo (nesse momento o Service Worker armazena todos os arquivos e questões em cache offline).
3. Toque no botão **Compartilhar** (ícone de quadrado com seta para cima na barra inferior).
4. Role para baixo e selecione **Adicionar à Tela de Início**.
5. Confirme o nome **OAB Trabalho** e toque em **Adicionar**.
6. Abra o aplicativo pelo novo ícone na Tela de Início: ele abrirá em modo **standalone** (tela cheia, sem barra de endereço), funcionará **offline** e salvará todo o progresso localmente.

## 3. Como Atualizar o Aplicativo Futuramente

1. Para adicionar novas questões, teses ou peças, edite os arquivos `js/db-questoes.js` ou `js/db-teses-pecas.js` diretamente no GitHub (ícone de lápis) ou enviando o arquivo atualizado.
2. **Passo obrigatório para atualizar o cache nos celulares:** abra o arquivo `sw.js` e altere a versão na primeira linha, por exemplo, de `'oab-trabalho-v1.0.0'` para `'oab-trabalho-v1.0.1'`.
3. Ao abrir o aplicativo no iPhone com internet, o banner superior **“Nova atualização jurídica disponível!”** aparecerá automaticamente; basta tocar em **Atualizar Agora**.

## 4. Limitações Técnicas Conhecidas no iOS e Soluções Aplicadas

- **Limpeza de cache pelo iOS:** Caso o usuário fique várias semanas sem abrir um PWA instalado e o armazenamento do iPhone esteja quase cheio, o Safari pode limpar o `localStorage`. Por isso, evite usar o modo "Navegação Privada" ao acessar o app.
- **Correção automática vs. Rubrica FGV:** Como o app funciona 100% offline sem servidor pago de IA externa, as peças práticas e o simulado utilizam o sistema oficial de **autoavaliação guiada por critérios idênticos aos espelhos da FGV**, garantindo precisão jurídica sem inventar notas arbitrárias.
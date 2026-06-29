# GoodLIB - Zlib & Anna's Archive Extension

Extensão para navegadores baseados em Chromium (Chrome, Arc, Brave) que adiciona links rápidos para Z-Library, Anna's Archive, Libgen, AudiobookBay e Gutenberg diretamente nas páginas de livros de diversas plataformas (Goodreads, StoryGraph, Hardcover, Babelio, NovelUpdates).

## Funcionalidades Principais

- **Botões Rápidos:** Adiciona botões visuais para abrir as páginas de busca de livros diretamente nos maiores repositórios.
- **Suporte Multi-plataforma:** Injeta os botões no Goodreads, StoryGraph, Hardcover, Babelio e NovelUpdates.
- **Dynamic Mirror Checker (Novidade):** Verifica constantemente o site `open-slum.org` para capturar as URLs ativas mais recentes do **Z-Library**, **Anna's Archive** e **Libgen**. Se um domínio principal cair, a extensão se atualiza sozinha a cada 4 horas ou na próxima vez que você abrir o navegador.
- **Painel Popup (Extensão):** Permite ativar ou desativar rapidamente quais atalhos você deseja que apareçam nas páginas de livros.

## Como Instalar (Modo Desenvolvedor)

Como esta versão possui nossas modificações e atualizações dinâmicas, ela deve ser instalada manualmente:

1. Clone ou baixe este repositório para o seu computador.
2. Abra o seu navegador (Google Chrome ou Arc) e acesse `chrome://extensions/`.
3. No canto superior direito da página, ative a chave **"Modo do desenvolvedor"** (Developer mode).
4. Clique no botão **"Carregar sem compactação"** (Load unpacked).
5. Selecione a pasta deste repositório (onde o arquivo `manifest.json` está localizado).
6. Pronto! Acesse qualquer livro no Goodreads ou StoryGraph e veja os botões funcionando.

## Sobre a Atualização Dinâmica (Open-Slum)

A extensão injeta um robô em plano de fundo (*Service Worker*) que visita de tempos em tempos a página do Open Slum para descobrir quais são as URLs oficiais e funcionais no momento. Se os botões pararem de funcionar do nada devido a uma queda de domínio, basta ir ao `chrome://extensions/` e clicar em **Recarregar (🔄)** no painel da extensão. Ela buscará os links online e consertará todos os atalhos automaticamente.

# Redesign visual final da Sampatonica

## Objetivo
Transformar a Home em uma presença institucional premium, clara e silenciosa, mantendo a autoridade corporativa e deixando casamentos e locação igualmente fáceis de encontrar. Nenhuma publicação, integração ou envio real será ativado.

## O que será alterado
- Reequilibrar o sistema visual para branco, off-white, cinza claro e preto profundo, com champagne/greige apenas como detalhe discreto.
- Refinar a tipografia serif + sans, ampliar respiros e reduzir caixa alta, bordas e blocos pesados.
- Criar um wordmark substituível e um cabeçalho fino com menu mobile por botão, sem a faixa horizontal de links.
- Reestruturar o hero para quase uma viewport, com a copy final aprovada e uma área editorial monocromática discreta no lugar do placeholder dominante.
- Redesenhar credibilidade, serviços, diferencial, Diageo, trabalhos, processo, públicos, FAQ, formulário e rodapé com a copy final fornecida.
- Remover a seção de escolha rápida por redundância; Casamentos e Locação permanecerão evidentes nos serviços, menu e micro-link do hero.
- Aplicar o mesmo sistema global às páginas `/casamentos` e `/locacao-copos-material-bar`, sem reescrever profundamente seu conteúdo.
- Adicionar reveals leves com IntersectionObserver, stagger curto e suporte a `prefers-reduced-motion`.

## Estrutura visual
- Serviços em composição editorial 3×2, com áreas monocromáticas preparadas para fotos reais e pouco chrome.
- Diageo em composição assimétrica com grande área visual, texto curto e micro-case integrado sem aparência de tabela.
- Portfólio como galeria editorial de imagens grandes, filtros discretos e legendas mínimas.
- Processo em três passos abertos; públicos em uma linha/lista editorial; formulário com campos de linha fina e CTA contido.

## Validação
- Conferir TypeScript e o estado atual do preview após as mudanças.
- Fazer QA visual em 375px, 768px, 1280px e 1440px na Home, `/casamentos` e `/locacao-copos-material-bar`.
- Verificar menu mobile, cabeçalho durante rolagem, filtros, formulário condicional e movimento reduzido.
- Confirmar ausência de erros visuais, de console e de execução.

## Restrições preservadas
- Somente frontend/preview; sem backend e sem publicação.
- Sem imagens de banco, depoimentos falsos, métricas ou claims não validados.
- Sem notas fiscais, valores, PO, CNPJ ou documentos.
- O formulário continua apenas validando localmente, sem envio real.

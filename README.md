# Sampatonica — o site

Este é o site da **Sampatonica**, empresa de coquetelaria, bar e eventos em São Paulo. Ele está no ar em **[sampatonica.bar](https://sampatonica.bar)**.

Abaixo eu explico, como se estivesse te mostrando o projeto, o que foi feito e por quê.

## A ideia

O objetivo do site é simples: quem chega entende em poucos segundos que a Sampatonica cuida de bar e coquetelaria para empresas, marcas, casamentos e celebrações, confia na equipe e pede uma proposta.

A linha visual é premium e editorial: fundo escuro, tipografia elegante, detalhes em âmbar e bastante respiro. A experiência foi pensada primeiro para o celular, mas também fica bonita no desktop.

## O que o visitante encontra

**Página inicial**
- **Hero** com a foto em destaque, a promessa da marca e o botão **"Crie seu bar"**.
- **Barra de confiança** com os nomes de clientes e espaços onde a equipe já trabalhou. No celular, os nomes rolam na horizontal.
- **Soluções**: um carrossel com os seis serviços (eventos corporativos, ativações de marca, masterclasses, casamentos, locação de copos e material, bar para eventos), cada um com foto real e link para a sua página.
- **Trabalhos** (onde a equipe já esteve), **como funciona** e o **case Diageo**.
- **Perguntas frequentes** e **formulário de proposta**, simples e rápido.

**Páginas de cada solução**
Cada serviço tem a sua página, com foto, explicação de como funciona, outras soluções e um botão para pedir proposta. Elas também ajudam o site a aparecer no Google quando alguém busca por esses serviços.

**Crie seu bar**
É uma experiência interativa em seis perguntas: tipo de evento, número de convidados, duração, estilo da carta, bebidas e quem fornece os destilados. No final, o visitante agita o celular como uma coqueteleira (ou toca num botão) para revelar:
- o formato de bar recomendado;
- quantas pessoas de equipe seriam necessárias;
- uma **estimativa de investimento**.

As perguntas se adaptam ao evento escolhido. Por exemplo, um casamento não oferece "menu rápido" e uma masterclass trabalha com grupos menores. O cálculo roda no servidor, então a tabela de preços nunca chega ao navegador do visitante. Dali, ele pode transformar o resultado em um pedido de proposta já preenchido.

## O que foi feito ao longo do projeto

- Recriei o site para ficar idêntico à versão aprovada no Lovable.
- Coloquei o site no ar em **sampatonica.bar**, com o domínio configurado e HTTPS.
- Adaptei tudo para o **celular**: foto do hero antes do botão, textos legíveis, sem rolagem lateral indesejada.
- Criei o efeito de **foto que se dissolve** no hero, para o visual ficar moderno e não "colado".
- Troquei as imagens de IA dos seis serviços por **fotos reais** da Sampatonica.
- Deixei a seção de soluções com **uma página dedicada por serviço**.
- Montei o "Crie seu bar" com **estimativa de orçamento** e opções coerentes com o evento.
- Cuidei do **Google (SEO)**: títulos, descrições, mapa do site, dados estruturados e o ícone da marca nos resultados de busca.
- Reforcei a **segurança** com cabeçalhos de proteção e política de conteúdo.

## Cuidados com a marca

- Os nomes de clientes e espaços aparecem em texto, sem logos de terceiros, e pertencem aos seus respectivos titulares.
- Não há números, prêmios ou depoimentos inventados.
- Informações internas de preço, margem e histórico de clientes **nunca** aparecem no site.

## Tecnologia (resumo)

O site usa React, TanStack Start, Tailwind e componentes shadcn/ui, e é publicado na Vercel. O passo a passo de publicação está em [DEPLOY.md](DEPLOY.md).

O projeto continua conectado ao [Lovable](https://lovable.dev), então o que for enviado para a branch principal sincroniza com o editor de lá.

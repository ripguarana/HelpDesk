# Diário de bordo do HelpDesk Escolar

Nosso grupo participou de duas aulas do trabalho final. Depois dessas aulas, continuei o projeto em casa.

## Aula 1 — Conversa sobre as melhorias

Na primeira aula, conversamos sobre o que dava para melhorar no HelpDesk. Escolhemos fazer o filtro por status e prioridade e o contador por status.

Dividimos as tarefas pelo que cada um tinha mais facilidade para fazer. Eu, Kawe, fiquei com a parte principal do código, com o apoio do Endryl. Marcos e Pedro ficaram com a apresentação.

Minha maior dificuldade era que eu ainda não sabia quais métodos do JavaScript usar para fazer as mudanças. A Larissa liberou o uso de IA com a condição de que a gente usasse com consciência e entendesse as sugestões antes de aplicar as mudanças.

Ai resolvemos começar tudo no dia seguinte

## Aula 2 — Envio do HelpDesk para o GitHub

No segundo dia, o Endryl foi à aula e enviou o HelpDesk para o repositório do grupo no GitHub. A maior dificuldade dele foi conseguir o código com outros grupos. Depois, ele revisou o HelpDesk e conferiu se todos os arquivos da versão original estavam lá. Com o projeto no GitHub, ficou mais fácil para eu continuar trabalhando em casa e adiantar as mudanças.

## Trabalho em casa — Primeira melhoria

No dia seguinte, comecei em casa o ajuste obrigatório na listagem e fiz a primeira melhoria, o filtro por status e prioridade. Conforme ia fazendo as mudanças, perguntava ao Endryl e ao resto do grupo o que eles achavam e se fazia sentido seguir com aquelas ideias.

Decidi terminar os ajustes obrigatórios primeiro e deixar o contador por status e os ajustes no visual para o segundo dia.

## Trabalho em casa — Segunda melhoria

No outro dia, fiz a segunda melhoria, o contador por status. Depois, aproveitei para ajeitar um pouco o visual do projeto.

Pedi ajuda ao GPT para entender como fazer o HelpDesk acompanhar o modo claro ou escuro do sistema. Ele me orientou a usar `prefers-color-scheme` no CSS para mudar as cores conforme o tema do aparelho.

Também pedi ajuda ao GPT para gerar a logo do HelpDesk Escolar. Escolhi o desenho de uma escola com traço grosso e um balão de conversa atrás, pensando em usar a mesma imagem no cabeçalho e como ícone no celular.

## 11/12/2026 — Verificação local da listagem

Perguntei ao GPT o que dava para melhorar e como fazer as mudanças. Com essa orientação, troquei `innerHTML` por `textContent` na linha que limpa a lista de chamados.

Na verificação no Chrome, a descrição `<b>teste</b>` de um chamado de prioridade "Alta" apareceu com os sinais `<` e `>`. Ao selecionar "Baixa", o cartão saiu da lista. Quando o filtro voltou para "Alta", o cartão apareceu de novo com a mesma descrição.

## Retrospectiva

O filtro por status e prioridade e o contador ficaram do jeito que a gente tinha planejado. Conseguir trabalhar no projeto em casa ajudou bastante, porque eu pude continuar as mudanças usando o código que já estava no GitHub.

No começo, eu ainda tinha dúvida sobre quais métodos do JavaScript usar. Pedi orientação ao GPT para entender as mudanças e fui aplicando cada parte. No ajuste da listagem, aprendi que `textContent` mostra o que a pessoa digitou como texto. Por isso, `<b>teste</b>` aparece com os sinais, do jeito que foi digitado.

Se eu começasse de novo, pediria a alguém para fazer uma arte para a logo do HelpDesk.

Hoje, cada navegador guarda os próprios chamados. Para o coordenador conseguir ver os mesmos chamados em outro computador, o aplicativo enviaria os registros para uma API rodando em um servidor. O servidor guardaria as informações em um banco de dados, e o coordenador poderia consultar os chamados pela mesma API.

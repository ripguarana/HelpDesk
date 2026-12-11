# Casos de uso do HelpDesk Escolar

## UC01 - Cadastrar um chamado

1. A pessoa abre a página "abrir comando"
2. Informa o setor ou local, escolhe a prioridade e escreve a descrição do problema.
3. Clica em "registrar chamado".
4. O app salva o chamado com um numero e o status "aberto", mostra a confirmação e limpa o formulário.

Se faltar algum campo obrigatório, o chamado fica sem ser cadastrado.

## UC02 - Listar e filtrar chamados por status

1. A pessoa abre a página "ver chamados"
2. Com o filtro em "todos"", o app mostra os chamados do mais recente ao mais antigo.
3. Em "filtrar", a pessoa escolhe "Aberto", "Em andamento" ou "Resolvido".
4. O app mostra somente os chamados do status escolhido. A pessoa pode voltar a "Todos" para ver a lista completa.

Quando a seleção fica sem resultados, o app mostra a mensagem de lista vazia ajudando a compreensão do usuario.

## UC03 - Alterar o status de um chamado

1. A pessoa abre "Ver Chamados" e encontra o chamado pelo número ou pelo local.
2. No cartão do chamado, escolhe o novo status. Por exemplo, muda de "Aberto" para "Em andamento".
3. O app salva o novo status e atualiza a listagem. Se o chamado nao corresponder ao filtro ativo, ele sai da lista exibida.
4. A pessoa pode consultar o chamado novamente depois de recarregar a página e ver o status salvo.

## UC04 - Filtrar chamados por status e prioridade

Melhoria planejada

1. A pessoa abre a página "Ver Chamados".
2. Seleciona um status, como "Aberto".
3. Seleciona uma prioridade, como "Alta".
4. A página mostra os chamados que atendem aos dois critérios. Nesse exemplo, aparecem apenas os chamados abertos de prioridade alta.

Se a pessoa escolher "Todos" no status ou "Todas" na prioridade, aquele campo deixa de restringir a lista. Quando nenhum chamado corresponder aos filtros, o app exibe a mensagem de lista vazia.

## UC05 - Consultar o contador por status

Melhoria planejada

1. A pessoa abre a página "Ver Chamados".
2. No topo da lista, vê quantos chamados estão "Abertos", "Em andamento" e "Resolvidos".
3. Se mudar o status de um chamado, o total do status anterior diminui e o total do novo status aumenta.
4. Ao usar um filtro na lista, os contadores continuam mostrando os totais de todos os chamados cadastrados.

Se ainda não houver chamados cadastrados, os três totais aparecem com valor zero.

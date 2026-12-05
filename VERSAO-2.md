# Ideias para a versão 2

Tudo que surgir durante a versão 1 e não for essencial para a demonstração vem para cá. Assim o escopo não cresce no meio do caminho.

## Análise dos treinos

- **Intenção do treino por aluno:** o treinador marca o que esperava de cada treino para cada aluno (leve, moderado, forte), e o painel destaca quando o aluno sentiu diferente do planejado.
- **Comparação com a última vez:** mostrar como o aluno sentiu o mesmo treino nas repetições anteriores.
- **Dor recorrente:** destacar dor leve no mesmo lugar em aulas seguidas.

## Mensagens

- **Mensagens sem marcar gênero:** ajustar os prompts para evitar "obrigado/obrigada" e outras palavras que marcam gênero, já que o apelido nem sempre deixa isso claro.
- **Lembrete no dia da aula:** de manhã, o treinador recebe o resumo dos alunos daquela turma.
- **Mensagem de incentivo nos dias de aula** (pedido do treinador): de manhã, o n8n pede ao Gemini uma sugestão de mensagem para a turma, usando o contexto da semana (como recordes), e envia ao treinador no Telegram. Ele ajusta e envia no grupo da turma.

- **Mensagem direto para o aluno:** hoje as mensagens semanais chegam ao treinador para ele encaminhar. Numa versão com alunos reais, elas podem ir direto para cada aluno, pelo canal que a turma já usa.

## Provas

- **Registro de provas e metas:** as metas de 1, 3 e 5 km sem parar são batidas em provas, não nos treinos. Um registro próprio de provas permitiria comemorar as metas com o aluno.

## Uso real

- **Piloto de 4 semanas com uma turma real**, com apresentação à turma e consentimento de cada aluno. Para dados reais, usar a chave do Gemini em projeto com faturamento (os dados não são usados para treinar modelos).
- **Página "Minha evolução" do aluno**, com acesso seguro (cada aluno só vê os próprios dados).
- **Onde rodar o n8n:** a versão 1 usou o período de teste do n8n Cloud. Para um uso contínuo, os fluxos exportados em `n8n/` podem ser importados num plano pago ou numa instalação própria.
- **Assistente do treinador com Google ADK**, que responde perguntas como "como a Bia está nas últimas semanas?" consultando a planilha.

## Fora do escopo

- Integração com relógio ou aplicativo de corrida.
- IA sugerindo ou montando treinos.
- Aplicativo próprio para celular.

## Novas ideias

<!-- Acrescente aqui, com a data e de onde veio a ideia. -->

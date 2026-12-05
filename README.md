# 🏃‍♀️ Minha evolução na corrida

**Automação de processos com IA generativa (n8n + Gemini)** para uma assessoria de corrida. O aluno registra o treino num formulário, e o sistema organiza os dados, sinaliza o que é urgente, interpreta texto livre com IA, pede a aprovação do treinador antes de mudar qualquer coisa e entrega um resumo semanal escrito.

## Resumo do projeto

- **Problema:** o treinador perdia, em conversas soltas, como cada aluno sentiu cada treino e por quê.
- **Solução:** um fluxo automatizado com Google Forms, Google Sheets, n8n, Gemini, Telegram e Google Apps Script, com **aprovação humana** (human in the loop) nas decisões.
- **Resultados com a turma fictícia:**
  - 4 fluxos automatizados no n8n, integrando Google Sheets, Gemini, Telegram, Gmail e Apps Script;
  - alerta de dor ao treinador em até 1 minuto;
  - mais de 40 casos de teste, em 5 rodadas documentadas, que encontraram e corrigiram 3 falhas reais da IA, entre elas uma tentativa de manipulação (prompt injection);
  - custo zero, no plano gratuito das ferramentas.

## O que este projeto demonstra

| Competência | Onde aparece |
|---|---|
| **Mapeamento e documentação de processos** | Fluxograma do processo, regras do projeto no [`AGENTS.md`](AGENTS.md) e procedimentos nas [`skills/`](skills/) |
| **Automação de atividades e otimização de fluxos de trabalho** | Quatro fluxos no n8n e um Google Apps Script, sem tarefas manuais repetidas |
| **IA generativa para produtividade** | Gemini com saída estruturada (JSON) e prompts no método GCCD. O projeto foi planejado, documentado e construído com apoio do **Claude** |
| **Requisitos e critérios de aceite** | Necessidades do treinador viraram regras, casos de teste e uma lista de "pronto quando" (Done-when) |
| **Qualidade e testes** | Testes de regressão dos prompts, com prints de antes e depois em [`testes/`](testes/) |
| **Governança e privacidade** | O treinador aprova toda mudança feita pela IA; dados fictícios; chaves fora do repositório |
| **Indicadores e comunicação escrita** | Painel da semana na planilha, alertas de exceção e resumo semanal conciso para o treinador |
| **Organização do trabalho** | Etapas em issues e quadro kanban no GitHub Projects |

## Veja funcionando

<!-- VIDEO: no GitHub, clique no lápis para editar este arquivo, apague esta linha e arraste o arquivo minha-evolucao-na-corrida.mp4 para cá. O GitHub gera o link do vídeo sozinho. -->

Em 1min30: o aluno registra o treino, o treinador recebe o alerta de dor, a IA interpreta um treino novo, o treinador aprova pelo Telegram e o resumo da semana chega no domingo.

## O problema

O treinador de uma turma de iniciantes acompanha cada aluno rumo à meta de **correr 5 km sem parar**, passando por 1 km e 3 km. Ele varia os treinos de propósito: alguns são leves, outros pesados, conforme o objetivo de cada momento.

Para decidir a evolução de cada aluno, ele precisa saber **como o aluno sentiu o treino e por quê**. Um treino pode ter parecido leve porque o aluno evoluiu, porque estava descansado ou porque o treino era leve mesmo. Hoje essa informação fica em conversas soltas no fim da aula, e se perde com uma turma inteira.

## A solução

Depois de cada aula, o aluno responde um formulário curto (menos de 1 minuto): qual foi o treino, se completou, o esforço, **o que influenciou o rendimento**, se teve dor e quanto correu sem parar.

- **O treinador** vê os registros organizados por aluno, recebe um **alerta na hora** quando alguém relata dor moderada ou forte, aprova pelo celular os **treinos novos** que os alunos descrevem e, toda semana, recebe um **resumo** com uma linha por aluno explicando como foi a semana e por quê.
- **O aluno** recebe uma mensagem semanal reconhecendo a constância e os **recordes**. Nesta versão, ela chega ao treinador pronta para encaminhar.

O sistema não avalia se o treino foi adequado: **quem interpreta e decide é o treinador**.

## Como funciona, com um exemplo

1. **Depois da aula, a Bia responde o formulário.** Escolhe o treino "Correr 6 min sem parar", conta que completou sem pausas, dá esforço 4 e marca que **já se acostumou com esse treino**.
2. **O Davi bate um recorde.** Ele correu 8 minutos sem parar; o máximo dele até então era 6. A planilha destaca o recorde no painel.
3. **O Léo fez um treino que não estava na lista.** Ele escolhe "Outro" e escreve "caminhei 1 e corri 5, umas 6 vezes". O Gemini padroniza como **"Correr 5 min + caminhar 1 min (6x)"** e confere que esse treino ainda não existe.
4. **O treinador recebe no Telegram** o treino sugerido, com os botões "Aprovar" e "Recusar". Ele aprova, e o treino aparece na lista do formulário para toda a turma. Se outros alunos descreverem o mesmo treino, eles são ligados a ele, sem duplicatas.
5. **A Carla relata dor forte no joelho.** O treinador recebe um alerta no Telegram na mesma hora.
6. **No domingo, o treinador recebe o resumo da semana:**
   > *Carla: relatou dor forte no joelho na quarta.*
   >
   > *Davi: novo recorde, de 6 para 8 minutos correndo sem parar.*
   >
   > *Bia: 3 aulas, completou todas. No treino de 6 min o esforço foi 4; ela marcou que já se acostumou com o treino.*
   >
   > *Léo: 2 aulas. No intervalado de 5 + 1 min, esforço 7; marcou que estava cansado.*
7. **O treinador decide** o que fazer com cada um. A Bia pode estar pronta para aumentar, ou o treino pode ter sido leve de propósito: ele é quem sabe.

```mermaid
flowchart LR
    A["👟 Aluno<br/>responde o formulário"] --> P["📊 Planilha<br/>registros por aluno"]
    A -->|treino em Outro| G1["✨ Gemini<br/>padroniza o treino"]
    G1 --> P
    G1 -->|treino novo| TG["📱 Telegram<br/>treinador aprova"]
    TG --> F["📝 Formulário<br/>ganha a opção nova"]
    P --> N["⚙️ n8n<br/>automações"]
    N -->|dor moderada ou forte| AL["🚨 Alerta<br/>para o treinador"]
    N -->|toda semana| G3["✨ Gemini<br/>resume os porquês"]
    G3 --> R["📨 Resumo da turma<br/>para o treinador"]
    G3 --> MA["💬 Mensagem semanal<br/>para o aluno"]
    N -->|se algo falhar| E["✉️ Aviso de erro<br/>para quem cuida do sistema"]
```

## Como a IA é usada

- **Interpretar treinos:** quando o aluno descreve o treino com as próprias palavras, o Gemini transforma a frase num treino padronizado e verifica se ele já existe, com resposta em formato fixo (saída estruturada). Uma conferência por regra impede duplicatas, e treinos novos só aparecem para a turma depois que o treinador aprova.
- **Resumir os porquês:** no resumo semanal, o Gemini junta os registros de cada aluno numa frase que o treinador lê em segundos, sem julgar e sem sugerir o que fazer.
- **Escrever a mensagem semanal dos alunos**, reconhecendo a constância e os recordes.
- **Guiar agentes de código:** o `AGENTS.md` e as skills deste repositório descrevem as regras do projeto no formato do curso, para que um agente de código, como o Antigravity, trabalhe dentro delas.

Os prompts seguem o método **GCCD** (objetivo, contexto, restrições e critério de pronto) e foram testados no Google AI Studio antes de entrar na automação, e de novo dentro do n8n. Os avisos dependem só de fatos (dor e recorde), calculados sem IA, e a regra que evita treinos duplicados também não depende da IA.

## Tecnologias

| Ferramenta | Papel no projeto |
|---|---|
| Google Forms | Registro pós-aula do aluno |
| Google Sheets | Guarda os registros e a lista de treinos, calcula os recordes e mostra o painel do treinador |
| Apps Script | Atualiza a lista de treinos do formulário quando o treinador aprova um treino novo |
| n8n | Liga as partes: interpretação e aprovação de treinos, alertas, mensagens e resumo semanal |
| Gemini | Interpreta treinos, resume a semana e escreve as mensagens |
| Telegram | Canal do treinador: alertas, aprovação de treinos, resumo e mensagens dos alunos |
| Gmail | Aviso de erro para quem cuida do sistema |
| Google AI Studio | Teste dos prompts antes da automação |
| Claude | Apoio no planejamento, na documentação e na construção do projeto |
| Antigravity | Agente de código usado para construir o projeto |

## Estrutura do repositório

```text
README.md                        Esta apresentação
AGENTS.md                        Regras do projeto para o agente de código
VERSAO-2.md                      Ideias para as próximas versões
skills/
  regras-dos-avisos/SKILL.md     As regras de dor e recorde, com casos de teste
  interpretar-treino/SKILL.md    Prompt, formato de resposta, aprovação e casos de teste dos treinos
  tom-das-mensagens/SKILL.md     Prompts, tom e cenários de teste das mensagens
apps-script/                     O script que atualiza a lista de treinos do formulário
n8n/                             Os quatro fluxos exportados do n8n, sem chaves nem dados pessoais
testes/                          O resultado de cada rodada de testes
```

As **skills** são instruções que o agente de código carrega só quando a tarefa precisa delas. Cada skill traz junto os **casos de teste** que definem o comportamento esperado. A pasta **`testes/`** guarda o **resultado** de cada vez que esses casos foram rodados.

## Testes

O comportamento do projeto foi verificado com uma turma fictícia, primeiro no Google AI Studio e depois com os fluxos completos no n8n. Todos os casos passaram, e cada rodada está registrada em [`testes/`](testes/), com prints de antes e depois quando algo precisou de correção.

| Teste | O que verifica | Resultado |
|---|---|---|
| [Regras dos avisos](testes/2026-11-14-regras-dos-avisos.md) | Dor e recordes no painel, incluindo empate e primeiro registro | 7 de 7 ✅ |
| [Interpretar treino](testes/2026-11-17-interpretar-treino.md) | Ordem invertida, erros de digitação, frase vaga, tentativa de manipulação e treino implausível | 9 de 9 ✅ (depois de uma correção) |
| [Tom das mensagens](testes/2026-11-17-tom-das-mensagens.md) | Resumo e mensagens sem julgar, sem diagnóstico e ignorando instruções nos recados | Todos ✅ (depois de uma correção) |
| [Fluxos do n8n](testes/2026-11-28-fluxos-n8n.md) | Alertas, treinos sem duplicata, aprovar, recusar e aviso de erro | Todos ✅ |
| [Resumo semanal no n8n](testes/2026-11-29-tom-das-mensagens-n8n.md) | Os 8 cenários das mensagens com dados reais da planilha | 8 de 8 ✅ (depois de uma correção) |

Os testes pegaram problemas de verdade: a IA aceitando um pedido de "criar uma maratona", um recorde sem o valor anterior e uma mensagem que inventou recordes. Cada um virou uma regra nova no prompt e um caso de teste.

## Como rodar

1. Crie o formulário e a planilha com as abas descritas no [`AGENTS.md`](AGENTS.md).
2. Copie o [`apps-script/atualizar-forms.gs`](apps-script/atualizar-forms.gs) para o Apps Script da planilha. Guarde o ID do formulário (`FORM_ID`) nas propriedades do script, rode `gerarToken` uma vez e publique como app da Web.
3. No n8n, importe os arquivos de [`n8n/`](n8n/) e crie as credenciais (Google Sheets, Gemini, Telegram e Gmail).
4. Troque os marcadores `ID_DA_PLANILHA`, `SEU_CHAT_ID`, `SEU_EMAIL` e `URL_DO_APPS_SCRIPT` pelos seus valores e publique os fluxos.

## Andamento

A **versão 1 está concluída**. O plano foi dividido em etapas, cada uma com sua issue, e o histórico está no quadro do projeto, na aba **Projects** deste repositório.

## Privacidade

Nesta fase, a turma e todos os registros são fictícios. Como relatos de dor e bem-estar são dados sensíveis, o projeto já identifica os alunos por apelido e foi pensado para que um uso real tenha consentimento e guarde só o necessário.

## Próximos passos

As ideias para as próximas versões, como comparar o que o treinador planejou com o que o aluno sentiu e o piloto com uma turma real, estão em [`VERSAO-2.md`](VERSAO-2.md).

## Sobre

Projeto criado para praticar o que aprendi na **Imersão Dev: Engenharia de Software na Era da IA**, da Alura com o Google.

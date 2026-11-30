/**
 * Atualiza a lista de treinos do Forms com os treinos da aba Treinos.
 *
 * - Entram na lista: todos os treinos, menos os que estão "Aguardando treinador" ou "Recusado".
 * - "Outro" fica sempre por último.
 * - Os destinos das opções (ir para a seção X) são mantidos.
 *
 * Configuração: em Configurações do projeto > Propriedades do script,
 * crie a propriedade FORM_ID com o ID do formulário (fica fora do código).
 */

const ABA_TREINOS = 'Treinos';
const COL_NOME = 1;   // coluna B: Nome padrão
const COL_STATUS = 8; // coluna I: Status
const FORA_DA_LISTA = ['Aguardando treinador', 'Recusado'];

function atualizarListaDoForms() {
  const formId = PropertiesService.getScriptProperties().getProperty('FORM_ID');
  if (!formId) throw new Error('Crie a propriedade FORM_ID nas configurações do projeto.');

  const form = FormApp.openById(formId);
  const item = form.getItems().find(i => i.getTitle().trim().startsWith('Qual foi o treino'));
  if (!item) throw new Error('Pergunta "Qual foi o treino" não encontrada no Forms.');

  const pergunta = item.getType() === FormApp.ItemType.LIST
    ? item.asListItem()
    : item.asMultipleChoiceItem();

  const atuais = pergunta.getChoices();
  const outro = atuais.find(c => c.getValue().trim() === 'Outro');
  const modelo = atuais.find(c => c.getValue().trim() !== 'Outro');
  if (!outro || !modelo) throw new Error('A pergunta precisa ter pelo menos um treino e a opção "Outro".');

  const linhas = SpreadsheetApp.getActive().getSheetByName(ABA_TREINOS)
    .getDataRange().getValues().slice(1);

  const nomes = linhas
    .filter(l => String(l[COL_NOME]).trim() !== '')
    .filter(l => !FORA_DA_LISTA.includes(String(l[COL_STATUS]).trim()))
    .map(l => String(l[COL_NOME]).trim());

  const opcoes = [...new Set(nomes)].map(nome => criarOpcao(pergunta, nome, modelo));
  opcoes.push(criarOpcao(pergunta, 'Outro', outro));
  pergunta.setChoices(opcoes);

  console.log('Lista atualizada com ' + nomes.length + ' treinos + Outro.');
  return nomes.length;
}

// Chamado pelo n8n quando o treinador aprova um treino no Telegram.
// O n8n manda o token como parâmetro (?token=...), guardado numa credencial do n8n.
function doPost(e) {
  const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  if (!token || !e || !e.parameter || e.parameter.token !== token) {
    return responder({ ok: false, erro: 'não autorizado' });
  }
  try {
    const total = atualizarListaDoForms();
    return responder({ ok: true, treinos: total });
  } catch (erro) {
    return responder({ ok: false, erro: String(erro.message || erro) });
  }
}

function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto))
    .setMimeType(ContentService.MimeType.JSON);
}

// Rode uma vez para criar o token. Ele aparece no registro de execução.
function gerarToken() {
  const token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('TOKEN', token);
  console.log('Token criado. Copie para a credencial do n8n e não publique: ' + token);
}

// Cria a opção copiando o destino (seção) de uma opção que já existe.
function criarOpcao(pergunta, valor, modelo) {
  const pagina = modelo.getGotoPage();
  if (pagina) return pergunta.createChoice(valor, pagina);
  const tipo = modelo.getPageNavigationType();
  if (tipo) return pergunta.createChoice(valor, tipo);
  return pergunta.createChoice(valor);
}

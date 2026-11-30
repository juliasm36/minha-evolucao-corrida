// Fluxo B - nó "Organizar semana" (Code, Run Once for All Items)
// Junta os registros dos últimos 7 dias por aluno e monta o texto que o Gemini vai resumir.
// Só organiza: não avalia nada. Os prompts ficam na skill tom-das-mensagens.

const campo = (o, nome) => o[Object.keys(o).find(k => k.trim() === nome)];
const numero = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(n) ? null : n; };
const lerData = v => {
  const m = String(v ?? '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) : null;
};
const texto = v => String(v ?? '').trim();

const registros = $('Ler registros').all().map(i => i.json)
  .map(r => ({
    quando: lerData(campo(r, 'Data')),
    apelido: texto(campo(r, 'Apelido')),
    treino: texto(campo(r, 'Treino')),
    completou: texto(campo(r, 'Completou')),
    esforco: texto(campo(r, 'Esforço')),
    motivo: texto(campo(r, 'Motivo')),
    dor: texto(campo(r, 'Dor')),
    onde: texto(campo(r, 'Onde')),
    tempo: numero(campo(r, 'Tempo (min)')),
    distancia: numero(campo(r, 'Distância (km)')),
    recado: texto(campo(r, 'Recado')),
    recorde: texto(campo(r, 'Recorde')),
  }))
  .filter(r => r.quando && r.apelido)
  .sort((a, b) => a.quando - b.quando);

const inicio = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
const dia = d => String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0');

// Recorde anterior = maior valor do mesmo aluno antes deste registro.
const anterior = (r, medida) => {
  const antes = registros
    .filter(x => x.apelido === r.apelido && x.quando < r.quando && x[medida] !== null)
    .map(x => x[medida]);
  return antes.length ? Math.max(...antes) : null;
};

const descrever = r => {
  const partes = [
    dia(r.quando) + ': ' + r.treino,
    r.completou,
    r.esforco ? 'esforço ' + r.esforco : '',
    r.motivo ? 'o que influenciou: ' + r.motivo : '',
    r.dor && r.dor !== 'Nenhuma' ? 'dor ' + r.dor + (r.onde ? ' (' + r.onde + ')' : '') : 'sem dor',
    r.tempo !== null ? 'correu ' + r.tempo + ' min sem parar' : '',
    r.distancia !== null ? 'correu ' + r.distancia + ' km sem parar' : '',
  ];
  if (r.recorde.includes('Tempo')) partes.push('RECORDE de tempo: de ' + anterior(r, 'tempo') + ' para ' + r.tempo + ' min');
  if (r.recorde.includes('Distância')) partes.push('RECORDE de distância: de ' + anterior(r, 'distancia') + ' para ' + r.distancia + ' km');
  if (r.recado) partes.push('recado do aluno: "' + r.recado + '"');
  return '- ' + partes.filter(Boolean).join('; ');
};

const daSemana = registros.filter(r => r.quando >= inicio);

// Turma = aba Alunos + quem registrou (caso alguém não esteja na aba).
const cadastrados = $('Ler alunos').all().map(i => texto(campo(i.json, 'Apelido'))).filter(Boolean);
const turma = [...new Set([...cadastrados, ...registros.map(r => r.apelido)])];

const alunos = turma
  .map(apelido => {
    const meus = daSemana.filter(r => r.apelido === apelido);
    return { apelido, total: meus.length, texto: apelido + ' (' + meus.length + ' registro(s) na semana):\n' + meus.map(descrever).join('\n') };
  });

const comRegistro = alunos.filter(a => a.total > 0);
const semRegistro = alunos.filter(a => a.total === 0).map(a => a.apelido);

const resumo = (comRegistro.length ? comRegistro.map(a => a.texto).join('\n\n') : 'Ninguém registrou aulas nesta semana.')
  + '\n\nNão registraram nenhuma aula: ' + (semRegistro.length ? semRegistro.join(', ') : 'ninguém');

return [{
  json: {
    resumo,
    alunos: comRegistro.map(a => ({ apelido: a.apelido, texto: a.texto })),
  },
}];

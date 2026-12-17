// Bateria do modo local da aba Tomografias. Dados fictícios, nenhum paciente real.
// Uso, na raiz do repositório:  node padroniza-prontuario/testes/rodar-tomografias.cjs
// Lê o motor de dentro de padroniza-prontuario/index.html e confere, em cada laudo, o estado de cada achado
// (pos = o laudo afirma, neg = nega, duv = não fecha), título, data, cenário, trechos esperados e três garantias:
// toda frase mostrada é literal, nenhum marcador entra na saída e nenhum número aparece sem estar no texto colado.
const fs = require('fs'), path = require('path'), os = require('os');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const i = html.indexOf('/* Padroniza prontuário CG — motor local');
const a = html.lastIndexOf('<script>', i) + '<script>'.length, b = html.indexOf('</script>', i);
const tmp = path.join(os.tmpdir(), 'prontuario-motor-' + process.pid + '.cjs');
fs.writeFileSync(tmp, html.slice(a, b));
const PPC = require(tmp);
fs.unlinkSync(tmp);
const casos = JSON.parse(fs.readFileSync(path.join(__dirname, 'tomografias.json'), 'utf8'));
const norm = s => String(s).replace(/\s+/g, ' ').trim();
const PESO = { pos: 3, duv: 2, neg: 1 };
let ok = 0, ruim = 0;
for (const c of casos) {
  const [Y, M, D] = c.hoje.split('-').map(Number);
  const erros = [];
  let r = null;
  try { r = PPC.tc(c.laudo, { clinica: c.clinica, resumo: c.resumo, hoje: new Date(Y, M - 1, D) }); } catch (e) { erros.push('exceção: ' + (e && e.message || e)); }
  if (r) {
    const e = c.espera || {};
    if (e.vazio) { if (!r.vazio) erros.push('devia sair vazio'); }
    else {
      const best = {};
      for (const d of r.det) if (!best[d.id] || PESO[d.st] > PESO[best[d.id]]) best[d.id] = d.st;
      for (const k of ['pos', 'neg', 'duv']) for (const id of e[k] || []) if (best[id] !== k) erros.push(`${id}: esperado ${k}, saiu ${best[id] || 'nada'}`);
      if (e.pos && !e.pos.length && /ALERTAS QUE/.test(r.atencao)) erros.push('não devia ter alertas');
      for (const id of e.nao || []) if (best[id]) erros.push(`${id}: não devia aparecer (saiu ${best[id]})`);
      if (e.titulo != null && r.exames[0].titulo !== e.titulo) erros.push(`título "${r.exames[0].titulo}" ≠ "${e.titulo}"`);
      if (e.data != null && r.exames[0].data !== e.data) erros.push(`data "${r.exames[0].data}" ≠ "${e.data}"`);
      if (e.cen && JSON.stringify(r.cenarios) !== JSON.stringify(e.cen)) erros.push(`cenários ${JSON.stringify(r.cenarios)} ≠ ${JSON.stringify(e.cen)}`);
      for (const t of e.tem || []) if (!r.atencao.includes(t)) erros.push(`atenção sem "${t}"`);
      for (const t of e.naoTem || []) if (r.atencao.includes(t)) erros.push(`atenção com "${t}"`);
      for (const t of e.pr || []) if (!r.pront.includes(t)) erros.push(`prontuário sem "${t}"`);
      for (const t of e.naoPr || []) if (r.pront.includes(t)) erros.push(`prontuário com "${t}"`);
      for (const t of e.av || []) if (!r.pontos.some(p => p.includes(t))) erros.push(`aviso sem "${t}"`);
      const fonte = norm(c.laudo + '\n' + c.clinica + '\n' + c.resumo);
      for (const l of r.atencao.split('\n')) { const m = l.match(/^(?:\d+\.|-) .+? — (.+)$/); if (m && !fonte.includes(norm(m[1]))) erros.push('frase não literal: ' + m[1].slice(0, 80)); }
      if (/\[\s*a confirmar\s*\]|\?\?\?/i.test(r.atencao + r.pront)) erros.push('marcador dentro da saída');
      const nums = new Set((fonte.match(/\d+(?:[.,]\d+)?/g) || []).map(x => x.replace(/^0+(?=\d)/, '')));
      const corpo = r.atencao.replace(/^\d+\. /gm, '').replace(/\(\d+\)/g, '').replace(/\b\d{2}\/\d{2}\/\d{2}\b/g, '');
      for (const n of corpo.match(/\d+(?:[.,]\d+)?/g) || []) if (!nums.has(n.replace(/^0+(?=\d)/, ''))) erros.push('número fora do texto colado: ' + n);
    }
  }
  if (erros.length) { ruim++; console.log('FALHA ' + c.nome + '\n  ' + erros.join('\n  ')); } else ok++;
}
console.log(`${ok} OK, ${ruim} falha(s) em ${casos.length} casos`);
process.exit(ruim ? 1 : 0);

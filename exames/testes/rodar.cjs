// Bateria do modo local de Exames (skill exames-marcos). Dados fictícios, nenhum paciente real.
// Uso, na raiz do repositório:  node exames/testes/rodar.cjs
// Lê o motor de dentro de exames/index.html e compara a nota (sem os avisos) com o esperado de cada caso.
const fs = require('fs'), path = require('path'), os = require('os');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const i = html.indexOf('/* Exames, culturas e AP — motor local');
const a = html.lastIndexOf('<script>', i) + '<script>'.length, b = html.indexOf('</script>', i);
const tmp = path.join(os.tmpdir(), 'exames-motor-' + process.pid + '.cjs');
fs.writeFileSync(tmp, html.slice(a, b));
const EXM = require(tmp);
fs.unlinkSync(tmp);
const casos = JSON.parse(fs.readFileSync(path.join(__dirname, 'casos.json'), 'utf8'));
let ok = 0, ruim = 0;
for (const c of casos) {
  const [Y, M, D] = c.hoje.split('-').map(Number);
  const r = EXM.process(c.entrada, { hoje: new Date(Y, M - 1, D), tipo: 'auto' });
  if (r.text === c.esperado) ok++;
  else { ruim++; console.log('FALHA ' + c.nome + '\n  esperado: ' + JSON.stringify(c.esperado) + '\n  saiu:     ' + JSON.stringify(r.text)); }
}
console.log(`${ok} OK, ${ruim} falha(s) em ${casos.length} casos`);
process.exit(ruim ? 1 : 0);

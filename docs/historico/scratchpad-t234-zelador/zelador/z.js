const fs = require("fs");
const f = process.argv[2];
let s = fs.readFileSync(f, "utf8");
const rep = (h, t) => {
  const re = new RegExp("(## " + h + "\\r?\\n\\r?\\n)<!--[^>]*-->");
  if (!re.test(s)) throw new Error("sem secao " + h);
  s = s.replace(re, (m, a) => a + t);
};
rep("Oportunidade", "`research/ferramentas/montar-contexto.js:377` (`nascidoNoRepositorio`, chamada em l.424) aceita como fonte de bundle qualquer arquivo fora das raizes proibidas e do ledger, sem exigir front matter, bloco `research-meta` nem sidecar `.meta.md`; recusar o arquivo sem cabecalho (ou restringir a porta a superficie que FONTES-E-ESCRITA.md nomear, OP-898) fecha o caminho por onde `fontes-t225/` entrou com 50 arquivos sem cabecalho (OP-881).");
rep("Por que vale", "Fonte sem cabecalho entra no bundle congelado e so e reprovada depois, e so para `fontes-tNNN` (case-sensitive; `fontes-T232/` e `fontes-externas-t232/` seguem invisiveis, medido por critico-T231-s1). Origem: Z-098. O zelador nao resolveu porque o conserto muda o que o bundle aceita e T-237 pode remontar bundle agora; a regra tambem pode tocar o que FONTES-E-ESCRITA.md declara (OP-898).");
rep("Custo estimado", "Uma rodada: guarda na porta, teste com fonte com e sem cabecalho, e conferencia de que os bundles congelados existentes (montar-contexto plan/verify) continuam verificando. Cara por exigir decidir se a recusa vale para bundles ja pinados.");
rep("Critério de morte", "Morre se, medido em copia, `npm run research:validate` ja reprova toda fonte sem cabecalho em qualquer diretorio (nao so `fontes-tNNN`) antes do congelamento, tornando a guarda na porta redundante.");
rep("Busca de duplicata", "Origem Z-098 (fila de zeladoria) e OP-881/OP-898 citadas no proprio item; nao varri outras OPs com motor controlado, entao nao afirmo ausencia de duplicata alem dessas.");
fs.writeFileSync(f, s);

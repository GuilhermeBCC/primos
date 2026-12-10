#!/bin/bash
# T-329: verificacao, OP por OP, do que cada candidata a obsoleta nomeia. Reexecutavel por ator distinto:
#   bash research/tarefas/T-329/outbox/codigo/verificar.sh
# Motor: git + grep -E (NUNCA -i com -F, AGENTS.md 2.10). Cada afirmacao de ausencia traz o denominador e um controle positivo.
cd "$(git rev-parse --show-toplevel)" || exit 2
echo "motor: $(git --version) | $(grep --version | head -1) | $(find --version 2>&1 | head -1)"
echo "denominador: git ls-files = $(git ls-files | wc -l) arquivos rastreados; fora de research/tarefas, research/oportunidades, research/revisoes, research/avaliacoes = $(git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | wc -l); arquivos no disco (fora de .git e node_modules) = $(find . -type f -not -path './.git/*' -not -path './node_modules/*' | wc -l)"
echo "HEAD = $(git rev-parse --short HEAD); commit que apagou legacy/: $(git log --diff-filter=D -1 --format='%h %ad %s' --date=short -- 'legacy/labs_archive/relacao_primo_quadrado_avancado/17_Rota_Teorema_Geral_Carries_Kummer.md')"
FORA='^research/(tarefas|oportunidades|revisoes|avaliacoes)/'
TRACK=$(mktemp); DISCO=$(mktemp); git ls-files > "$TRACK"; find . -type f -not -path './.git/*' -not -path './node_modules/*' -not -path './research/tarefas/*' -not -path './research/oportunidades/*' > "$DISCO"
trap 'rm -f "$TRACK" "$DISCO"' EXIT
# alvo <basename>: rastreado vivo fora de tarefas/OPs/pareceres; no disco fora de tarefas; copias congeladas em research/tarefas; ultimo commit que apagou
alvo() {
  local b="$1"
  local vivos; vivos=$(cat "$TRACK" | grep -E -i -e "(^|/)$b\$" | grep -v -E "$FORA")
  local disco; disco=$(grep -E -i -e "/$b\$" "$DISCO")
  local cong; cong=$(cat "$TRACK" | grep -E -i -e "(^|/)$b\$" | grep -c -E '^research/tarefas/')
  local ap; ap=$(git log --diff-filter=D -1 --format='%h %ad' --date=short -- "*$b" 2>/dev/null)
  echo "  alvo $b: vivos_rastreados=$(echo -n "$vivos" | grep -c .) | no_disco_fora_de_tarefas=$(echo -n "$disco" | grep -c .) | copias_congeladas_em_research/tarefas=$cong | ultimo_commit_que_apagou=${ap:-nenhum}"
  [ -n "$vivos" ] && echo "$vivos" | sed 's/^/      VIVO: /'
}
controle() { # controle <basename> : o mesmo comando alvo sobre arquivo que EXISTE
  echo "  controle positivo (mesma funcao sobre arquivo que existe):"; alvo "$1" | sed 's/^/  /'
}
cit() { # cit <regex ERE>: ocorrencias em texto vivo (fora de tarefas/OPs/pareceres/avaliacoes/projecoes)
  local n; n=$(git grep -i -E -e "$1" -- . ':!research/tarefas' ':!research/oportunidades' ':!research/revisoes' ':!research/avaliacoes' ':!research/projecoes' | wc -l)
  echo "  citacoes vivas de /$1/ (git grep -i -E): $n"
}
KROT='Rota_Teorema|Rota_Fatoracao'
echo; echo "=== OP-145 (Rota 22 secao 4 / 18_kummer_central_valuation_sum.py)"
alvo 22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md; alvo 18_kummer_central_valuation_sum.py; controle 24_Rota_Fatoracao_Central_Kummer_Preprint.md
echo "  a afirmacao 'converge ... 1.5' foi herdada por texto vivo?"; (grep -n -i -E 'limite te[oó]rico|converge.{0,40}1[.,]5' artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md | wc -l | sed 's/^/  linhas no Preprint 24 (grep -i -E): /'); echo "  controle do grep: linhas com 'kummer' no mesmo arquivo = $(grep -c -i kummer artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md)"
echo; echo "=== OP-160 (Rota 21 / 17_kummer_asymptotic_valuation.py)"
alvo 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md; alvo 17_kummer_asymptotic_valuation.py; controle 24_Rota_Fatoracao_Central_Kummer_Preprint.md
echo; echo "=== OP-161 (scripts 12..17 e Rotas 18, 19, 20)"
for b in 12_kummer_single_carry.py 13_kummer_general_carry.py 14_kummer_row_carry.py 15_kummer_valuation_sum.py 16_kummer_cumulative_valuation.py 17_kummer_asymptotic_valuation.py 18_Rota_Teorema_Carry_Linha_Kummer.md 19_Rota_Teorema_Soma_Valoracoes_Kummer.md 20_Rota_Teorema_Valoracao_Acumulada_Kummer.md; do alvo "$b"; done; controle paper_kummercarries.tex
echo "  (19_Rota: nome exato nao confirmado por mim; ver padrao amplo abaixo)"; echo "  padrao amplo ^(1[2-9]|2[0-3])_(Rota|kummer) rastreado fora de tarefas/OPs: $(git ls-files | grep -E -i -e '(^|/)(1[2-9]|2[0-3])_(Rota|kummer)' | grep -v -E "$FORA" | wc -l) (a unica esperada e 24_Rota, que NAO casa 1[2-9]|2[0-3]); controle: padrao ^24_Rota casa $(git ls-files | grep -E -i -e '(^|/)24_Rota' | grep -v -E "$FORA" | wc -l)"
echo "  o preprint vivo 24 repete a descricao 'forca bruta = divisibilidade de cada coeficiente'? $(grep -c -i -E 'verificando individualmente a divisibilidade|medidas diretamente de cada coeficiente|verifica[cç][aã]o de divisibilidade' artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md) linhas (grep -c -i -E)"
echo; echo "=== OP-162 (Rota 17 / kummer_general_carry.csv)"
alvo 17_Rota_Teorema_Geral_Carries_Kummer.md; alvo kummer_general_carry.csv; controle 24_Rota_Fatoracao_Central_Kummer_Preprint.md
echo "  o preprint vivo 24 repete 'exatamente zero'? $(grep -c -i -E 'exatamente zero|exactly zero' artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_kummercarries.tex | tr '\n' ' ') (grep -c -i -E, por arquivo)"
echo; echo "=== OP-163 (Rota 18 / kummer_row_carry.csv)"
alvo 18_Rota_Teorema_Carry_Linha_Kummer.md; alvo kummer_row_carry.csv; controle 24_Rota_Fatoracao_Central_Kummer_Preprint.md
echo; echo "=== OP-171 (Rota 21 / kummer_asymptotic_valuation.csv)"
alvo 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md; alvo kummer_asymptotic_valuation.csv; controle 24_Rota_Fatoracao_Central_Kummer_Preprint.md
echo; echo "=== OP-182 (Rotas 20 e 21)"
alvo 20_Rota_Teorema_Valoracao_Acumulada_Kummer.md; alvo 21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md; controle 24_Rota_Fatoracao_Central_Kummer_Preprint.md
echo "  o preprint vivo 24 repete a faixa p em {2,3,5}? $(grep -c -E '\{ ?2, ?3, ?5 ?\}' artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md) linhas"
echo; echo "=== OP-246 (FORMULA_C5_FROBENIUS.md:169)"
alvo FORMULA_C5_FROBENIUS.md; controle FORMULA_C5_FROBENIUS.md >/dev/null; echo "  (controle abaixo: arquivo vizinho do mesmo lab que a OP cita e que existe no repo?)"; alvo preprint_paley_clique_ramsey.tex
echo "  a grafia errada c4=p(p-1)/384*... vive em texto?"; n=$(git grep -E -e 'p\(p ?- ?1\)/384' -- . ':!research/tarefas' ':!research/oportunidades' ':!research/revisoes' ':!research/avaliacoes' ':!research/projecoes' | wc -l); echo "  git grep -E 'p\\(p ?- ?1\\)/384' fora de tarefas/OPs/pareceres: $n ocorrencias; controle: mesma regex sobre a propria OP-246 e o bundle de T-075 = $(git grep -l -E 'p\(p-1\)/384' -- research/oportunidades/OP-246-* research/tarefas/T-075 | wc -l) arquivos"
echo "  a grafia correta que a OP cita existe? research/evidencias/brain/C-074/evidencia.md: $(git grep -c -E '1536' -- research/evidencias/brain/C-074/evidencia.md) linhas com 1536"
echo; echo "=== OP-296 (m2_schoof.cpp em brain/ e em labs/curvas_elipticas_schoof; m2_schoof_results.txt)"
alvo m2_schoof.cpp; alvo m2_schoof_results.txt; controle m2_ec_fast.cpp
echo "  fontes-legadas/labs/curvas_elipticas_schoof/codigo existe? $(ls -d fontes-legadas/labs/curvas_elipticas_schoof/codigo 2>&1 | head -1)"
echo "  propriedade.md cita m2_schoof? $(grep -c -i -E 'm2_schoof' research/migracao/propriedade.md) linhas (grep -c -i -E); controle: cita primos_curva_eliptica $(grep -c -i -E 'primos_curva_eliptica' research/migracao/propriedade.md) linhas"
echo; echo "=== OP-776 (DEC-008: 'Os parametros do piloto sao escolha do dono' / 'Esta e a fonte da decisao, e e a unica')"
echo "  arquivo DEC-008-piloto-de-frente-cientifica.md rastreado vivo: $(git ls-files | grep -E -i -e 'DEC-008-piloto' | grep -v -E "$FORA" | wc -l); ultimo commit que apagou: $(git log --diff-filter=D -1 --format='%h %ad %s' --date=short -- 'research/governanca/DEC-008-piloto-de-frente-cientifica.md')"
echo "  frases em texto normativo vivo (git grep -i -E, sem .log.md): $(git grep -i -E -e 'escolha do dono|par[aâ]metros do piloto|fonte da decis[aã]o, e [eé] a [uú]nica' -- research/governanca AGENTS.md ':!*.log.md' | wc -l) ocorrencias"
echo "  controle: mesma regex SEM excluir .log.md: $(git grep -i -E -e 'escolha do dono' -- research/governanca AGENTS.md | wc -l) ocorrencia(s) (piloto-frente-admitida.log.md); e 'piloto' em DECISOES.md: $(git grep -c -i -E -e 'piloto' -- research/governanca/DECISOES.md)"
echo "  DEC-008 hoje (DECISOES.md): $(grep -n -E '^## DEC-008' research/governanca/DECISOES.md); atribuicao 'O dono, verbatim' dentro da secao? $(sed -n '/^## DEC-008/,/^## DEC-009/p' research/governanca/DECISOES.md | grep -c -i -E 'verbatim|o dono')"
echo
echo "################ MANTIDAS: o que prova que o alvo ainda existe (ou que a obsolescencia nao esta provada)"
echo; echo "=== OP-293 (criterio de morte de T-084 e documentos resultados_m2_ec_2026-05-14/16.md)"
echo "  T-084: $(grep -m1 '^estado_operacional' research/tarefas/T-084/tarefa.md); criterio cita 664579: $(grep -c -E '664579' research/tarefas/T-084/tarefa.md) linhas"
alvo resultados_m2_ec_2026-05-16.md; alvo resultados_m2_ec_2026-05-14.md
echo; echo "=== OP-297 (linhas 30 e 61 do documento base de C-012)"
alvo resultados_m2_ec_2026-05-16.md; echo "  linhas 30 e 61 hoje:"; sed -n '30p;61p' fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | cut -c1-160
echo; echo "=== OP-299 (pasta_legado dos documentos de fronteira; secao 1 do REGISTRY)"
for b in F-01_uniformidade_tensorial.md F-02_curvas_elipticas.md F-03_np_bacias_crt.md F-09_algebra_aritmetica_cliques.md; do alvo "$b"; done
echo "  REGISTRY.md (viva, em fontes-legadas) ainda repete caminho inexistente: $(grep -n -E 'labs/ramsey_paley_clique' fontes-legadas/brain/REGISTRY.md | cut -c1-120); 'labs/ramsey_paley_clique' existe? $(ls -d fontes-legadas/labs/ramsey_paley_clique 2>&1 | head -1)"
echo "  gate de pasta_legado em research/ferramentas: $(git grep -c -E 'pasta_legado' -- research/ferramentas | wc -l) arquivos (git grep -c -E); controle: 'ESTADOS_DE_BLOQUEIO_CAIDO' em despertar.js = $(git grep -c -E 'ESTADOS_DE_BLOQUEIO_CAIDO' -- research/ferramentas/despertar.js)"
echo; echo "=== OP-300 (custo.py de T-083)"
alvo custo.py; echo "  a regra geral que ela enuncia ('modelo de custo de enumeracao de mutantes nao usa o original') foi absorvida por norma? git grep -i -E 'mutante' em research/governanca, research/ferramentas, AGENTS.md (sem .log.md): $(git grep -i -E 'mutante' -- research/governanca research/ferramentas AGENTS.md ':!*.log.md' | wc -l) ocorrencias; controle: 'subagente' em FLUXO.md = $(git grep -c -i -E 'subagente' -- research/governanca/FLUXO.md)"
echo; echo "=== OP-329 (m2_ec_fast.cpp:159 corn_ok/corn_fail)"
grep -n -E 'corn_ok|corn_fail' fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp research/evidencias/m2_ec_fast_v2.cpp
echo; echo "=== OP-340 (find_theta_refinado.patch em T-093, zeros_LE_v2.cpp)"
ls research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch; echo "  T-093: $(grep -m1 '^estado_operacional' research/tarefas/T-093/tarefa.md); laco de 60 iteracoes no patch: $(grep -c -E 'iter<60' research/tarefas/T-093/outbox/codigo/find_theta_refinado.patch) linhas"; alvo zeros_LE_v2.cpp
echo; echo "=== OP-438, 450, 488, 491, 493, 499, 500, 503, 504, 505, 512, 516, 517, 520 (linhagem de janela W, T-106..T-124; premissa do relato: 'linhagem encerrada em 2026-09-23')"
for f in research/tarefas/T-092/outbox/tabelas/saida_10e7.txt research/tarefas/T-106/outbox/resultado.md research/tarefas/T-106/outbox/tabelas/varredura_w.txt research/tarefas/T-115/outbox/resultado.md research/tarefas/T-116/outbox/resultado.md research/tarefas/T-117/outbox/resultado.md research/tarefas/T-118/outbox/resultado.md research/tarefas/T-120/outbox/resultado.md research/tarefas/T-122/outbox/tabelas/medicao.txt; do [ -e "$f" ] && echo "  existe  $f" || echo "  AUSENTE $f"; done
echo "  RC-T-120*.md em research/revisoes: $(ls research/revisoes/RC-T-120*.md 2>/dev/null | grep -v -c '\.log\.md') pareceres; estado do principal: $(grep -m1 '^estado:' research/revisoes/RC-T-120-o-veredito*.md | grep -v log)"
for t in 106 107 114 115 116 117 118 119 120 121 122 123 124 125; do echo "  T-$t: $(grep -m1 '^estado_operacional' research/tarefas/T-$t/tarefa.md)"; done
echo "  janelaRecenteDias vivo em retrospectiva.js: $(git grep -c -E 'janelaRecenteDias' -- research/ferramentas/retrospectiva.js) linhas (git grep -c -E)"
echo "  registro de 'linhagem encerrada em 2026-09-23' em norma/DEC/lab (git grep -i -E 'vaz[aã]o.{0,60}encerrad|encerrad.{0,60}vaz[aã]o|linhagem.{0,30}janela.{0,40}(encerr|fech)' em research/governanca research/labs research/avaliacoes AGENTS.md, sem o diretorio da nota de triagem): $(git grep -i -E 'vaz[aã]o.{0,60}encerrad|encerrad.{0,60}vaz[aã]o|linhagem.{0,30}janela.{0,40}(encerr|fech)' -- research/governanca research/labs research/avaliacoes AGENTS.md ':!research/avaliacoes/revisao-op-aceitas-2026-12-09' ':!*.log.md' | wc -l) ocorrencias; controle: 'janelaRecenteDias' em research/ = $(git grep -l -E 'janelaRecenteDias' -- research/ferramentas | wc -l) arquivo(s)"
echo; echo "=== OP-565 (14 bloqueadas da linha de base de T-146)"
for t in 066 076 077 078 082 092 100 104 112 124 126 128 135 138; do echo "  T-$t: $(grep -m1 '^estado_operacional' research/tarefas/T-$t/tarefa.md)"; done
echo; echo "=== OP-617 (nomearSubator / exigirSeparacao / DESPERTAR.md 5.6)"
git grep -n -E 'function nomearSubator|function exigirSeparacao' -- research/ferramentas | cut -c1-140
echo "  DESPERTAR.md existe? $(ls research/governanca/DESPERTAR.md 2>&1 | head -1)"
echo "  FLUXO.md 2.1 diz sobre linhagem do subator? $(grep -c -i -E 'lista de nomes|nunca.{0,10}reaproveite' research/governanca/FLUXO.md) linhas (grep -c -i -E)"

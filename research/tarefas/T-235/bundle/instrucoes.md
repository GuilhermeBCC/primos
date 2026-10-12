---
id: bundle:4e0bfb74-a350-4cb0-a359-98ab3932a8f8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:4e0bfb74-a350-4cb0-a359-98ab3932a8f8
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-893 (ler inteira; diagnostico completo em RC-T-229 achado A1, scripts em research/tarefas/T-229/outbox/codigo/ e no parecer). fontes-legadas/ e copia byte a byte e nao se edita: o sucessor vai na outbox e o integrador o coloca onde FONTES-E-ESCRITA.md manda (precedente: sucessor declarado em research/evidencias/ com comentario 'sucessor de...'). Ground truth antes de medir. g++ existe no ambiente; python nao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T235-s1`, 2026-10-11, etapa 0)

Tarefa de conserto de codigo com medicao, nao de afirmacao de novidade (portao de precedencia nao
se aplica: nada aqui reivindica resultado matematico; Cornacchia e algoritmo publicado). O mesmo ator
monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-235/outbox/`.
Obrigatoria: `resultado.md`. Opcionais: `codigo/*.cpp`, `codigo/*.js`, `codigo/*.sh`,
`tabelas/*.txt|*.csv|*.json`, `propostas.md` (via `node research/ferramentas/propor.js`).
`fontes-legadas/` e copia byte a byte e NAO se edita.

### 2. OBJETO

A funcao `cornacchia` (l.16-66) de `m2_ec_fast.cpp` (copia congelada, sha256 `4a367ad3ab25...`)
e o fallback `eisenstein_bf` (l.68-78). Diagnostico de partida: `OP-893` e `RC-T-229` achado A1
(congelados): 33553 de 39231 primos `p = 1 mod 3`, `7 <= p <= 10^6`, caem no fallback; causas
(1) l.22 usa nao-residuo QUADRATICO como se fosse CUBICO (13042), (2) o laco l.39-64 nunca testa
`u = 2b` (20511). Os scripts de T-229 (`a09-gera-cornacchia-verbatim.js`,
`a09-cornacchia-verbatim.cpp`, T-229 concluida, imutaveis) sao o modelo de extracao verbatim.

### 3. O QUE O EXECUTOR FAZ

1. Escreve hipotese, predicao, criterio de sucesso e de morte (papel §2) ANTES de compilar.
2. Gera, por script (nao por copia a mao), um programa de medicao que contem: as l.1-78 da copia
   congelada de `m2_ec_fast.cpp` VERBATIM (`cornacchia` original e `eisenstein_bf`), o sucessor
   corrigido, e um `main` de contagem. O sucessor e funcao NOVA (outro nome) — a original fica
   intacta para dar a contagem "antes" no mesmo binario.
3. Ground truth no output, antes de qualquer contagem: `pi(10^6) = 78498`, contagem de
   `p = 1 mod 3` reproduzindo 39231 e a contagem "antes" reproduzindo 33553/13042/20511 de OP-893.
   Falhou, nada do programa vale.
4. Mede sobre `p = 1 mod 3`, `7 <= p <= 10^6` (mesmo dominio de OP-893): quantos primos o sucessor
   devolve `false` (= cairia no fallback) e quantos divergem de `eisenstein_bf` (representacao
   `p = s^2 + st + t^2`, comparada como par normalizado; declarar a normalizacao). Tambem conta
   divergencias da `cornacchia` ORIGINAL quando ela devolve `true`.
5. Tenta refutar: controle independente (Cornacchia padrao escrito de outro jeito, ou faixa maior
   que 10^6) e checagem `s^2+st+t^2 = p` de toda saida `true`.
6. Tempo: so informativo (papel §0.4/§5), com estado da maquina. O criterio de OP-893 sobre tempo de
   parede de `m2_ec_fast` ate 10^8 NAO e criterio desta tarefa (o da tarefa e o pre-registrado no
   front matter); se medido, vai como numero informativo.
7. Entrega no `resultado.md` a instrucao de onde o integrador coloca o sucessor: arquivo em
   `research/evidencias/` com cabecalho `research-meta` e comentario "Sucessor de ..." (precedente
   congelado: `research/evidencias/detector-tautologia-v2.js`, l.11-12), conforme
   `FONTES-E-ESCRITA.md`. O executor nao escreve em `research/evidencias/`.

### 4. CRITERIO DE MORTE (pre-registrado no front matter da tarefa, transcrito)

Falha se o sucessor corrigido ainda cair no fallback em mais de 1 por cento dos primos
`p = 1 mod 3` ate 10^6, ou se divergir de `eisenstein_bf` em qualquer primo (fonte: saida do script
de medicao da outbox). Uma tentativa; se falhar, registra e propoe, nao itera sobre o criterio.

## Equivalencias de caminhos legados

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.

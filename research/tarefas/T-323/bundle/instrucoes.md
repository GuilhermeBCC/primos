---
id: bundle:1e9c81ad-e96b-4d5b-a24a-65a37c8caa10:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:1e9c81ad-e96b-4d5b-a24a-65a37c8caa10
---

# Instrucoes

ORIGEM: exploracao em chat pedida pelo Guilherme (2026-12-03 e 2026-12-07); o integrador de 2026-12-07 nao achou ponto de decisao por falta de tarefa e de RC formal (OP-1072). ENTRADAS (referencie no bundle): research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md; research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md; research/labs/curvas-elipticas-schoof/fronteira.md (secoes 6 e 7); research/labs/curvas-elipticas-schoof/experimentos/xp-ida-e-volta.js, xp-volta-b-decodificador.js, xp-colisoes-n-t1.js; research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-ida-e-volta-p5000.txt, xp-volta-b-p3000.txt, xp-colisoes-n-t1-p5000.txt e seus .meta.md. PASSOS: (1) copiar o codigo para outbox/codigo/ e reexecutar xp-volta-b-decodificador.js 3000 1000000, citando comando, saida e sha256; (2) escrever e rodar um script proprio que enumere os 32 vetores (c3,c4,c7,c8,c15) e confira que (u,t1) e injetivo, e que conte quantos dos 32 padroes ocorrem entre os primos 11<=p<=3000 (os dois achados que o critico de 2026-12-07 deixou so no scratchpad); (3) refazer a derivacao de n, t1 e t2 a partir de F3 com cada passo escrito, e conferir F1-F3 na fonte com marcador de leitura (AGENTS.md 2.11): Goren-Love sec. 3.2.2 (math.mcgill.ca/goren/PAPERSpublic/RISAT.pdf), Ghantous arXiv:2101.08761 Teorema 2.4, e Gross 1987 Prop. 1.9 se acessivel; fonte nao aberta e vao de literatura, registre e mantenha a forma condicional; (4) escrever outbox/resultado.md separando definicao, proposicao, prova, evidencia e o que segue condicional. Todo numero cita o comando que o produziu (AGENTS.md 2.4). NAO FACA: nao criar C-NNN nem escrever em research/evidencias/; nao editar os arquivos do lab (so ler); nao afirmar originalidade (e do dono, AGENTS.md 2.12); nao chamar a proposicao de teorema enquanto F1-F3 nao forem lidos na fonte primaria.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


### Dados transcritos 1 — `xp-volta-b-p3000.txt`, integral

Fonte: `research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-volta-b-p3000.txt`, `sha256 9f194d79ab612713cbca63fcaa9cb4431763c1585f78c83ff4c3eafc43cc7e93` (bytes do disco), 383 B, lido nesta montagem; confere com o `alvo_sha256` do sidecar `.meta.md` congelado. Transcricao verbatim abaixo (a ferramenta nao congela `.txt` sem id sob research/).

```
p=5 (fora do domínio p>=11): n=1 t1=3 t2=9 -> decodifica 13
p=7 (fora do domínio p>=11): n=1 t1=3 t2=9 -> decodifica 13
grafos medidos, 11<=p<=3000: 426 (52.8 s)
  fórmula de n: falhas 0; fórmula de t_1: falhas 0; fórmula de t_2: falhas 0
  decodificador nos valores MEDIDOS devolve p: falhas 0 []
decodificador nos valores das FÓRMULAS, 11<=p<=1000000: 78494 primos, falhas 0
```

### Dados transcritos 2 — `xp-ida-e-volta-p5000.txt`, integral

Fonte: `research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-ida-e-volta-p5000.txt`, `sha256 136262d3fc638473a0787a938b7ca135920877a1a6728c0a29ef01ec0d574580` (bytes do disco), 1023 B, lido nesta montagem; confere com o `alvo_sha256` do sidecar `.meta.md` congelado. Transcricao verbatim abaixo (a ferramenta nao congela `.txt` sem id sob research/).

```
primos 5..5000: 667 grafos X_p construídos em 235.8 s
n(p) = floor(p/12)+{0,1,1,2}: falhas 0
t_1 = tr M contra fórmula de laços: falhas 0 []
VOLTA A (massa no grafo): reversibilidade inconsistente em 0 grafos; p decodificado errado em 0 [] ; grafos onde a massa não decide (escalas válidas > 1): [ [ 5, [ 13, 7, 5 ] ], [ 7, [ 13, 7, 5 ] ], [ 13, [ 13, 7, 5 ] ] ]
VOLTA B com (n, t_1..t_0): 224 classes com >1 primo; envolvendo p>=17: 223 [
  [ 11, 17, 19 ],
  [ 23, 29, 31, 37 ],
  [ 41, 43 ],
  [ 47, 53, 61 ],
  [ 59, 67, 73 ],
  [ 71, 79 ]
] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_1): 47 classes com >1 primo; envolvendo p>=17: 46 [
  [ 29, 37 ],
  [ 71, 79 ],
  [ 89, 97 ],
  [ 131, 139 ],
  [ 173, 181 ],
  [ 449, 457 ]
] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_2): 1 classes com >1 primo; envolvendo p>=17: 0 [] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_3): 1 classes com >1 primo; envolvendo p>=17: 0 [] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_4): 1 classes com >1 primo; envolvendo p>=17: 0 [] [ [ 5, 7, 13 ] ]
```

### Dados transcritos 3 — `xp-colisoes-n-t1-p5000.txt`, integral

Fonte: `research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-colisoes-n-t1-p5000.txt`, `sha256 756e585e752b75f3a705175b3e9450e230545079a4886987b0edf0434acd0a66` (bytes do disco), 707 B, lido nesta montagem; confere com o `alvo_sha256` do sidecar `.meta.md` congelado. Transcricao verbatim abaixo (a ferramenta nao congela `.txt` sem id sob research/).

```
classes com colisão (n,t1), 17<=p<=5000, pelas fórmulas: 46 ; todas são pares com diferença 8: true
candidatos de n: p em {12n-13,12n-7,12n-5,12n+1}: confere true
todas as colisões: [[29,37],[71,79],[89,97],[131,139],[173,181],[449,457],[491,499],[593,601],[701,709],[719,727],[743,751],[761,769],[911,919],[929,937],[1013,1021],[1163,1171],[1223,1231],[1289,1297],[1373,1381],[1559,1567],[1601,1609],[1979,1987],[2003,2011],[2129,2137],[2213,2221],[2273,2281],[2339,2347],[2381,2389],[2549,2557],[2609,2617],[2843,2851],[3011,3019],[3221,3229],[3323,3331],[3449,3457],[3491,3499],[3533,3541],[3701,3709],[3911,3919],[4019,4027],[4289,4297],[4583,4591],[4649,4657],[4751,4759],[4793,4801],[4943,4951]]
```

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.

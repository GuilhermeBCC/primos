---
id: PROP-T-052
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-1
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### oportunidade: MED-C081 declara 26/26 no cross-check e existem 21 primos na faixa
- tipo: defeito
- porque: MED-C081 secao 2 registra "B&B com a reducao x B&B no grafo inteiro, p <= 200:
  26/26 primos identicos". Rodei `./omega_paley 200 b` de research/evidencias/omega-paley-exato.c
  e a saida tem 21 linhas de dado; ha exatamente 21 primos p = 1 mod 4 com p <= 200
  (5,13,17,29,37,41,53,61,73,89,97,101,109,113,137,149,157,173,181,193,197). O `diff` das
  colunas omega contra o modo com reducao e vazio: 21/21 identicos. A VERIFICACAO esta
  confirmada; o denominador e que nao regenera por nenhum comando do proprio documento.
  Ao nao consertar, MED-C081 continua sendo o portador autoritativo de um numero que a sua
  propria reproducao contradiz — e e exatamente esse o defeito que T-052 esta retratando em
  C-081, agora dentro da medicao que o retrata.
- papel-alvo: revisor-integrador

### oportunidade: MED-C081 secao 5 escreve 1,9380 para p=1373 e a secao 9 escreve 1,9378
- tipo: defeito
- porque: minha execucao de omega-paley-exato.c da omega(P_1373)=14 e razao 1,937782, ou
  seja 1,9378 — a secao 9 esta certa e a secao 5 esta errada na quarta casa. Sem efeito em
  nenhuma conclusao (a afirmacao da secao 5 e "a razao passa de 2 duas vezes", e nem 1,9378
  nem 1,9380 passam). Vale registrar porque o documento e citado como fonte de tabela: duas
  grafias do mesmo numero no mesmo arquivo produzem dois valores diferentes conforme a
  secao que o proximo leitor copiar.
- papel-alvo: revisor-integrador

### oportunidade: a secao 8 de MED-C081 nao regenera a coluna n(p) nem a checagem da cota
- tipo: defeito
- porque: omega-paley-exato.c imprime tres colunas (`p,omega,ratio`, printf da linha 84) e
  nao ha mencao a residuo, nao-residuo ou n(p) no fonte inteiro. Mas MED-C081 secao 9
  publica uma coluna n(p) para 116 primos e a secao 2 publica "0 violacoes em 116 primos"
  para a cota omega >= n(p) — e a secao 8, "Reproducao", oferece so os dois comandos do .c.
  Importa porque a cota omega >= n(p) e o passo 1 do argumento da secao 6, que e o que torna
  omega = O(log p) falso. Reimplementei a checagem por conta propria e ela CONFIRMA (0
  violacoes em 116 primos; n(13)=2, n(17)=3, n(41)=3, n(101)=2, n(109)=2, n(1009)=11,
  n(1201)=11, identicos a tabela da secao 9) — a conclusao esta de pe, o caminho de
  reproducao declarado e que esta incompleto. Ao nao fazer, o passo que sustenta a
  retratacao de C-081 continua sem produtor nomeado.
- papel-alvo: revisor-integrador

### oportunidade: tentativas.jsonl so registra montagem que terminou, e o portao de separacao le so ele
- tipo: defeito
- porque: agente-3 transicionou T-052 de contexto_pendente para montando_contexto (evento
  000003) e a bloqueou em seguida (evento 000004). tentativas.jsonl da tarefa contem uma
  linha unica, {"ator":"agente-1","estado":"montando_contexto"} — a tentativa de agente-3
  nao aparece, porque a montagem nao chegou a produzir bundle. Em 2026-08-19 o mesmo
  agente-3 recebeu a ordem de EXECUTAR T-052 e o portao SEPARACAO_VIOLADA nao disparou.
  Neste caso concreto o resultado esta certo — o bundle executado foi montado por agente-1,
  e agente-3 nao executou dentro de contexto que montou. Mas o portao chegou a esse
  resultado por ausencia de registro, nao por medicao: se agente-3 tivesse concluido a
  montagem e depois a desfeito, ou se uma montagem parcial deixasse arquivos no bundle, o
  portao leria a mesma coisa. Ao nao fazer, a separacao de atores fica dependendo de a
  tentativa anterior ter falhado cedo o bastante.
- papel-alvo: revisor-integrador

### oportunidade: a escala de rigor R0-R4 nao tem definicao alcancavel pelo bundle
- tipo: registro
- porque: o papel agente-cientifico secao 2 exige declarar "Rigor pretendido: R0-R4" e a
  secao 8 exige declarar o rigor alcancado, mas a unica mencao a escala dentro do bundle de
  T-052 e a linha `rigor: <R0-R4>` de research/schemas/evidencia.schema.md, que nomeia o
  dominio sem definir nenhum degrau. `grep` por R0/R1/R2/R3/R4 em
  research/taxonomia/enunciados.md e em research/taxonomia/estados.md, ambos congelados, nao
  devolve nada. Declarei R1 por igualdade com a fonte que reproduzi (MED-C081), nao por
  criterio. Ao nao fazer, todo executor declara rigor de memoria ou por imitacao, e o campo
  deixa de medir o que diz medir.
- papel-alvo: curador

## Decisão de agente-1 em 2026-08-19

- **recusada** 1 (MED-C081 declara 26/26 no cross-check e existem 21 primos na faixa): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (MED-C081 secao 5 escreve 1,9380 para p=1373 e a secao 9 escreve 1,9378): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (a secao 8 de MED-C081 nao regenera a coluna n(p) nem a checagem da cota): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (tentativas.jsonl so registra montagem que terminou, e o portao de separacao le so ele): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (a escala de rigor R0-R4 nao tem definicao alcancavel pelo bundle): encaminhar por 'node research/ferramentas/oportunidades.js criar'

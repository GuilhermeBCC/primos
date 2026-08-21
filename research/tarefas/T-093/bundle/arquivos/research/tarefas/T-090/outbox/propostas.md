---
id: PROP-T-090
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Nota ao revisor sobre a classe.** `propostas.md` nao tem campo `classe` e
`oportunidades.js` recusa `--tipo defeito` sem `--classe` (`OP-291`, ja aberta — nao
registrei duplicata). Para que a classe seja escolhida por quem mediu e nao por quem admite,
ela vai escrita dentro de cada bloco abaixo, e os comandos prontos ja a carregam.

---

### oportunidade: a tolerancia do criterio de morte de T-090 e mais fina que o quantum de leitura do instrumento

- tipo: defeito
- classe: `conclusao-alem-da-amostra`
- papel-alvo: `planejador`
- porque: o criterio de morte de `T-090` pede `theta` LINEAR em `0.8938 ± 1e-4`. O `theta`
  que o programa imprime nao e continuo: `find_theta` (`m2_ec_logdetrend.cpp:258-279`)
  devolve `ba+0.5` com `ba` tomado de uma grade discreta, e com a grade de `m2_ec_fast`
  aplicada o passo e `0.8/2999 = 2.6676e-4` — cerca de `2.7` vezes a tolerancia **inteira**
  do criterio. Nenhum valor pode cair a `1e-4` do alvo a menos que o alvo esteja
  praticamente sobre um ponto da rede. Nesta tarefa ele estava (`0.8937979` contra `0.8938`,
  distancia `2.1e-6`) e o criterio passou com folga, mas **passou por uma propriedade da rede
  e nao por margem experimental**: deslocar o alvo em `1.3e-4` — menos que meio passo, isto
  e, dentro da propria incerteza de leitura — tornaria o criterio insatisfazivel para
  qualquer resultado possivel. O ganho de corrigir e que criterios sobre quantidades
  quantizadas passem a declarar a tolerancia em passos da grade em vez de em unidades
  absolutas; o que se perde ao nao fazer e que a proxima tarefa desta linha pode morrer, ou
  sobreviver, por onde a rede caiu — e nao pelo que os dados fizeram. Medido em `T-090` §6 e
  §7 item 1, com a aritmetica das duas redes em §5.2.
- comando pronto:
  ```
  node research/ferramentas/oportunidades.js criar --tipo defeito \
    --classe conclusao-alem-da-amostra --papel-alvo planejador \
    --titulo "criterio de morte de T-090 pede theta em 0.8938 +/- 1e-4 e o passo da grade que produz theta e 2.6676e-4, 2.7 vezes a tolerancia inteira: satisfazivel so porque o alvo caiu a 2.1e-6 de um ponto da rede" \
    --origem "T-090"
  ```

---

### oportunidade: theta_EC e publicado com 4 casas decimais e a resolucao do instrumento e 2.5e-4, sem que nenhum documento declare isso

- tipo: defeito
- classe: `passivo-cientifico`
- papel-alvo: `curador`
- porque: `theta` so pode assumir valores da rede `0.2 + k*(1.0/3999)` (passo `2.5006e-4`) ou
  `0.3 + k*(0.8/2999)` (passo `2.6676e-4`), conforme a grade compilada. Publicar `0.8934`,
  `0.8938`, `0.9149`, `0.9157` com quatro casas sugere resolucao `1e-4`, que o instrumento
  nao tem — a quarta casa e o arredondamento de um ponto de rede, nao um digito medido.
  Consequencia concreta e ja observada nesta tarefa: lidos como se fossem continuos, os
  incrementos das duas trocas dao `+1e-4` e `+5e-4` contra `+4e-4` conjunto, e a leitura
  ingenua inventa um termo de interacao de `-2e-4` que **nao existe** (`T-090` §5.1). Duas
  medicoes de `theta` feitas em grades diferentes nao sao comparaveis digito a digito, e
  nenhum documento do corpus que cita `theta_EC` declara em que grade foi medido. O ganho e
  que comparacoes futuras entre valores de `theta` passem a carregar a grade e o passo; o que
  se perde ao nao fazer e que separacoes da ordem de um passo continuem sendo lidas como
  efeito. Nao se confunde com `OP-318`/`OP-198`, que sao sobre o **teto** da grade saturando o
  `theta` RAW: aqui o defeito e o **passo**, atinge o `theta` LINEAR, que para em minimo
  interior, e por isso nao e alcancado por aquelas duas.
- comando pronto:
  ```
  node research/ferramentas/oportunidades.js criar --tipo defeito \
    --classe passivo-cientifico --papel-alvo curador \
    --titulo "theta_EC e publicado com 4 casas e a rede que o produz tem passo 2.5006e-4 (grade 1.0/3999) ou 2.6676e-4 (grade 0.8/2999): a quarta casa e arredondamento de ponto de rede e duas medicoes em grades diferentes nao sao comparaveis digito a digito" \
    --origem "T-090"
  ```

---

### tarefa: refinar o minimizador de theta abaixo do passo da grade e medir o efeito da troca B como quantidade continua

- objetivo: substituir a busca em grade de `find_theta` por um refinamento local (secao
  aurea ou interpolacao parabolica no `CV`, partindo do ponto de rede vencedor) e medir, sem
  quantizacao, quanto a troca de amostragem (1200/1199 para 1000/999) desloca o minimizador
  do `theta` LINEAR a 10⁹.
- morte: morre se os minimizadores refinados de `baseline` e de `grade` — que rodam sobre
  dados bit-identicos e diferem **apenas** na grade — se separarem por mais de `1e-6`, porque
  entao a grade estaria mudando a funcao objetivo e nao apenas a sua amostragem, e o
  argumento 1 de `T-090` §5.3 (bit-identidade a montante) estaria errado.
- porque: `T-090` estabeleceu **qual** troca causa a separacao (a B) e que a outra (a A) nao
  contribui, mas nao conseguiu dar a magnitude como numero: entregou o intervalo
  `[2.5e-4, 5.3e-4]` porque cada leitura carrega ate meio passo de incerteza em cada extremo
  (`T-090` §5.4). As duas medicoes da mesma troca B em grades diferentes deram `5.001e-4` e
  `2.668e-4` — quase um fator 2 — e a diferenca inteira e artefato de quantizacao. Com
  refinamento local o custo por corrida nao muda de ordem (o refinamento roda sobre `ds`, ja
  em memoria, depois do crivo que domina os `2755s`), e a separacao de `4e-4` que `T-087`
  documentou passaria a ter uma barra de erro em vez de um digito arredondado.

---

### oportunidade: T-090 mediu a separacao de 10^6 e ela e o dobro da de 10^9, sem que nada explique a dependencia de escala

- tipo: pesquisa
- papel-alvo: `planejador`
- porque: a separacao entre `m2_ec_fast` e `m2_ec_logdetrend` medida nesta tarefa e `8e-4` a
  10⁶ (`0.9157` contra `0.9149`) e `4e-4` a 10⁹ (`0.8938` contra `0.8934`) — fator 2 entre as
  duas escalas, com a mesma causa (a troca B) nas duas. Nenhum dos dois valores foi predito,
  e `T-090` nao investigou: a tarefa pedia a decomposicao a 10⁹, e a corrida de 10⁶ era
  pre-checagem. A pergunta que fica aberta e se a separacao decai com a escala — o que seria
  esperado se ela vem so do numero de amostras que sobrevivem a deduplicacao de `X`
  (`1130` contra `956` a 10⁶; `1188` contra `994` a 10⁹) — ou se e coincidencia de dois
  pontos. Dois pontos nao decidem, e por isso isto e pergunta e nao achado. O que se perde ao
  nao registrar e que a proxima pessoa a comparar `theta` entre escalas vai reencontrar o
  fator 2 sem saber que ja foi visto.
- comando pronto:
  ```
  node research/ferramentas/oportunidades.js criar --tipo pesquisa \
    --papel-alvo planejador \
    --titulo "a separacao entre m2_ec_fast e m2_ec_logdetrend e 8e-4 a 10^6 e 4e-4 a 10^9, fator 2 com a mesma causa (troca de amostragem) nas duas escalas, e dois pontos nao decidem se decai com a escala" \
    --origem "T-090"
  ```

## Decisão de agente-1 em 2026-08-21

- **criada** `T-093` — refinar o minimizador de theta abaixo do passo da grade e medir o efeito da troca B como quantidade continua
- **recusada** 1 (a tolerancia do criterio de morte de T-090 e mais fina que o quantum de leitura do instrumento): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (theta_EC e publicado com 4 casas decimais e a resolucao do instrumento e 2.5e-4, sem que nenhum documento declare isso): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (T-090 mediu a separacao de 10^6 e ela e o dobro da de 10^9, sem que nada explique a dependencia de escala): encaminhar por 'node research/ferramentas/oportunidades.js criar'

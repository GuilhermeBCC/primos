---
id: RC-C-097
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: C-097
severidade: bloqueante
estado: resolvida
origem: decisao das oportunidades abertas
criado_em: 2026-08-11
atualizado_em: 2026-08-21
---

# RC-C-097 — dois enunciados sob um unico status, rigor e retratacao

> `estado: resolvida` em 2026-08-21 pelo arquiteto, por ordem do dono de destravar os
> pareceres bloqueantes abertos. **O menor conserto foi percorrido na ordem que ele mesmo
> manda.**
>
> **Passo 1 — a verificacao que fechava o parecer sem divisao, se desse corolario.** Deu
> **resultado proprio**, por tres medicoes em `legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md`:
> (i) a barreira esta rotulada **Teorema 4** (§8, "Limite Fundamental") num documento que
> reserva "Corolario" para a §5, onde estao os Corolarios 1, 2 e 3 — o autor distingue os dois
> e escolheu teorema; (ii) a prova acrescenta um ingrediente ausente da equivalencia, o
> fechamento em dimensao 3 da algebra `span{I, A, J-I-A}` do SRG; (iii) carrega hipotese
> propria e mais estreita. Isto tambem **exclui a explicacao rival** que este parecer construiu
> ("um teorema com sua consequencia imediata") — ela era barata de excluir, e foi.
>
> **Passo 2 — a divisao.** Em `legacy/brain/REGISTRY.md`, `C-097` ficou com a equivalencia e a
> barreira recebeu **`C-112`** (`no_go`), `depende_de: C-097`. `C-097` **nao foi renumerado,
> nao foi rebaixado e nao foi retratado**, como o parecer exige.
>
> **Um achado que o parecer nao tinha, e que a divisao obrigou a registrar:** o enunciado
> antigo afirmava a barreira para cospectrais **em geral**, e a prova de §8 estabelece so para
> SRGs cospectrais **de mesmos parametros** — medido em `research/entregas/T-011-c-097.md`.
> `C-112` nasce ja com o escopo corrigido. E `algebraic_hierarchy.py`, citado como evidencia
> desde maio, **nao existe neste repositorio** (`AUD-REGISTRY-79` §3, reconferido em 21/ago):
> saiu da celula, que agora cita as secoes do teorema.
>
> O dossie `research/evidencias/brain/C-097/evidencia.md` foi atualizado no mesmo ato (enunciado,
> tres digests legados e `tipo_enunciado`, que deixou de ser o `tese_argumentativa` que o achado
> 3 chama de paliativo). As 84 entidades pinadas ao digest do `REGISTRY` foram recertificadas;
> `validar.js` passa.
>
> **O que este parecer NAO resolve, e segue de pe:** o **passo 3** — cada metade receber o
> rigor que a sua propria evidencia sustenta (achado 2, `maior`). `C-097` continua `R2` e
> `C-112` ainda **nao tem dossie preparado**, porque `migrar.js prepare-claim` aborta com
> `ENOENT` desde a renomeacao de `obsidian/` para `legacy/` — defeito registrado em **`OP-317`**
> nesta mesma rodada. Preparar o dossie a mao seria fabricar artefato de migracao. Atribuir
> rigor e do revisor-integrador na migracao, e nao deste ato.

## Contrato e execução

`C-097` afirma, numa linha: *"Equivalência algébrica P_k = f(A, A^2, ..., A^k) **+**
barreira espectral irremovível para SRGs cospectrais"*. Status `CONFIRMED`, evidência
`algebraic_hierarchy.py` e `TEOREMA_COMPLETUDE.md` §6, §8.

São **dois enunciados** ligados por um `+`, e eles têm naturezas diferentes: o primeiro é
uma equivalência algébrica; o segundo é uma afirmação de impossibilidade (`no_go`).

## Achados

**1 — `bloqueante`. Um status não decide dois enunciados.**
Claim é a unidade que recebe status, rigor e retratação. Se a equivalência se confirmar e a
barreira cair — ou o inverso — não há como registrar isso: `C-097` teria de estar
simultaneamente confirmado e retratado.
*Menor conserto:* dividir em dois, preservando `C-097` para o primeiro enunciado, sem
renumerar, e abrindo ID novo para a barreira, com relação explícita entre eles.

**2 — `maior`. Os dois enunciados exigem rigores diferentes.**
Equivalência algébrica é `equivalencia`, demonstrável, e pede `estado_prova`. Barreira
irremovível é `no_go`, e uma afirmação de impossibilidade só chega a R3+ com prova ou com
varredura exaustiva do espaço — verificação em SRGs cospectrais amostrados não basta.
Empacotados, o rigor do conjunto herda o do elo mais forte, que é o comportamento errado.

**3 — `menor`. A migração mitigou o sintoma.**
Classificar `C-097` como `tese_argumentativa` foi o único tipo que acomoda dois enunciados —
e por isso mesmo é o tipo que esconde o defeito. Fica registrado que a classificação atual é
paliativo, não decisão.

## Explicação rival

**A rival: não são dois enunciados, e sim um teorema com sua consequência imediata.**
Se a barreira espectral for corolário direto da equivalência, empacotar é legítimo — um
claim pode conter teorema e corolário.

**Não foi excluída, e é barata de excluir:** basta verificar em `TEOREMA_COMPLETUDE.md` §6 e
§8 se a barreira é derivada da equivalência ou estabelecida por argumento próprio. Duas
seções distintas para as duas partes é indício de que são independentes — mas indício não é
verificação, e por isso este achado é `maior` e não `bloqueante`.

## O que não caiu

**O mérito dos dois enunciados não foi atacado neste parecer.** Não há aqui nenhuma razão
para duvidar da equivalência nem da barreira; `algebraic_hierarchy.py` existe e
`TEOREMA_COMPLETUDE.md` tem as seções citadas.

O defeito é de **granularidade do registro**, não de conteúdo. Isso importa: `C-097` não deve
ser rebaixado nem retratado — deve ser **dividido**.

## Menor conserto

Dividir, na ordem:

1. verificar em §6/§8 se a barreira é corolário ou resultado próprio — se for corolário, o
   parecer se fecha sem divisão, registrando a verificação;
2. se for resultado próprio, `C-097` fica com a equivalência (`equivalencia`, com
   `estado_prova` declarado) e a barreira recebe ID novo (`no_go`), com relação
   `deriva_de` ou `depende_de` conforme o caso;
3. cada um recebe o rigor que a sua própria evidência sustenta.

Nenhum dos três passos exige medição nova.

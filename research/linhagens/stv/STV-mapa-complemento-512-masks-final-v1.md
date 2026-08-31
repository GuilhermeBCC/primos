---
id: STV-mapa-complemento-512-masks-final-v1
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_final_v1.md`
> - **digest da origem:** `f954dc8eb3edd37e…`
> - **o original declara:** *"Status: Proposicao validada por decomposicao em blocos."* · *"Nivel de Rigor: R3 de contabilidade global, herdando provas locais R3 dos blocos incorporados."* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_mapa_complemento_512_final.py

---
# Mapa completo dos 512 masks

## Autor

Guilherme Farias Lima

## Status

Proposicao validada por decomposicao em blocos.

## Nivel de Rigor

R3 de contabilidade global, herdando provas locais R3 dos blocos incorporados.

## Resumo

O mapa v12 cobria `501/512` masks. O saldo v12 de 11 masks foi fechado por
cinco orbitas locais. A uniao das duas partes cobre os 512 masks da expansao.

## Formula Total

```txt
S_512(p) =
p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

onde `p=a^2+b^2`, `a` impar, `b` par, `u=a^2-b^2`.

## Decomposicao

Mapa v12:

```txt
S_v12 = 15T5 - 42p^2 + 810p - 3474 + 12up - 222u.
```

Saldo v12:

```txt
S_saldo = p^3 - 12p^2 + 56p - 105 - 6u.
```

Soma:

```txt
S_v12 + S_saldo =
p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_mapa_complemento_512_final.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_final.txt`
- Status: `PASSOU`
- Controles:
  - `covered_v12=501`;
  - `saldo_v12=11`;
  - `total_masks=512`;
  - `total_unique=512`;
  - `unresolved_total=0`;
  - soma por particao igual a soma Hadamard total.

## Red Team

**Possivel contraexemplo:** retratacao de algum bloco local anterior. Esta nota
depende da cadeia de blocos R3; se um bloco for retratado, o mapa completo deve
ser rebaixado.

**Risco de artefato:** reduzido pela auditoria final, que compara a soma por
particao com a soma total Hadamard dos 512 masks.

**Metrica mede o avanco real?** Sim para fechamento combinatorio da expansao.
Nao mede precedencia historica nem transforma automaticamente a formula em
resultado publicavel.

**Conclusao:** a expansao dos 512 masks esta fechada no escopo computacional e
formal local do lab.

## Limitacoes

1. A precedencia historica ainda precisa ser auditada contra literatura
   primaria.
2. A conexao com `c_3(Gamma)` e normalizacoes de cliques deve permanecer
   explicitamente separada do mapa bruto de masks.
3. `c_6/W_3` continua bloqueado pelos gates especificos do scheduler.

## Proximos Testes

1. Criar um documento de consolidacao do fechamento dos 512 masks com a lista
   de dependencias R3.
2. Fazer red team de normalizacao: conferir como `S_512` entra exatamente na
   formula de `c_3(Gamma)` e no fator combinatorio usado no README.
3. Só depois transferir a tecnica para `c_6/W_3`.

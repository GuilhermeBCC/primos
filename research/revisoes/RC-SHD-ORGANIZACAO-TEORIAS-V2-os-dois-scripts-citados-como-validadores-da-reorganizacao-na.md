---
id: RC-SHD-ORGANIZACAO-TEORIAS-V2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: SHD-ORGANIZACAO-TEORIAS-V2
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-SHD-ORGANIZACAO-TEORIAS-V2 — os dois scripts citados como validadores da reorganizacao nao existem, e o caminho de pasta descrito nao corresponde ao disco

## Contrato e execução

Documento de governanca que declara concluida uma reorganizacao das teorias e apresenta secao de validacao computacional com dois comandos de shell.

## Achados

**Bloqueante.** Os dois scripts citados como validadores, `validar_organizacao_teorias.py` e `validar_contribuicoes_originais.py`, nao existem no repositorio. Alem disso o caminho de pasta descrito (`legado/2026-05-08_pre_reorganizacao/`) nao corresponde a estrutura real em disco: os arquivos vivem diretamente sob `legacy/brain/shared/teorias/legado/`.

**Menor conserto:** corrigir o caminho e remover ou recuperar as duas linhas de validacao.

## Explicação rival

Rival plausivel: a reorganizacao ocorreu e apenas os validadores se perderam. Nao muda o veredito, porque o documento apresenta a validacao como feita e conferivel.

## O que não caiu

O conteudo reorganizado existe de fato — `fundamentos.md`, `tabela4.md`, `teoria_do_vazio.md` foram localizados em disco.

## Oportunidades

Mesmo validador fantasma dos outros quatro documentos da linhagem.

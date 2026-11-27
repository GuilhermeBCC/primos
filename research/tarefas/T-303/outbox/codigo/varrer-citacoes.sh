#!/bin/sh
# research-meta: T-303 varredura de citacoes a Sander 1992 nos textos obtidos. Uso: sh varrer-citacoes.sh <raiz-fontes>
# Motor: GNU grep 3.0 (grep -E, nunca -F com -i); pdftotext (poppler) e OCR Windows.Media.Ocr (granville).
R="$1"
grep --version | head -1
echo "--- sha256 dos arquivos baixados"
for f in "$R"/sander1993-cambridge/file.bin "$R"/sander1992-mathematika39/file.bin "$R"/arxiv2606.29062/file.bin "$R"/arxiv2004.05376/file.bin "$R"/granville1999-powerful/file.bin "$R"/lista/oa-citantes.json "$R"/lista/s2.json "$R"/acta1995/file.bin "$R"/kolesnik2001/file.bin "$R"/erdos-kolesnik1999/file.bin; do sha256sum "$f"; done
echo "--- citacoes a Sander 1992 (autor ou numero de referencia) por texto; denominador = paginas do PDF"
for d in sander1993-cambridge:text.txt sander1992-mathematika39:text.txt arxiv2606.29062:text.txt arxiv2004.05376:text.txt granville1999-powerful:ocr.txt; do
  dir=${d%%:*}; t=${d##*:}
  echo "## $dir ($t) paginas: $(pdfinfo "$R/$dir/file.bin" 2>/dev/null | grep Pages | tr -s ' ')"
  grep -n -E "Sander|SANDER|Reine Angew|reine angew|Prime power divisors of binomial" "$R/$dir/$t" | cut -c1-160
done
echo "--- varredura de palavras de erro perto de Sander (zero e informativo, nao prova)"
for d in sander1993-cambridge:text.txt sander1992-mathematika39:text.txt arxiv2606.29062:text.txt arxiv2004.05376:text.txt granville1999-powerful:ocr.txt; do
  dir=${d%%:*}; t=${d##*:}
  echo "## $dir: $(grep -c -i -E "erratum|corrigend|Berichtigung|mistake|flaw|incorrect|gap in|error in" "$R/$dir/$t") linhas com termo de erro"
  grep -n -i -E "erratum|corrigend|Berichtigung|mistake|flaw|incorrect|gap in|error in" "$R/$dir/$t" | cut -c1-160
done
echo "--- controle de leitura: termo que comprovadamente esta no texto"
grep -c -E "Erdos|Erd.s" "$R/arxiv2004.05376/text.txt"
grep -c -E "Kolesnik" "$R/arxiv2004.05376/text.txt"
grep -c -E "Erd" "$R/arxiv2606.29062/text.txt"

// Extrai zeros do arquivo Odlyzko (markdown) para texto puro
#include <cstdio>
#include <cstring>
#include <cstdlib>
int main() {
    FILE* f = fopen("C:\\Users\\guilh\\.gemini\\antigravity\\brain\\af76a980-3bca-45a0-92d1-a534c1355636\\.system_generated\\steps\\2220\\content.md", "r");
    if (!f) { printf("Erro ao abrir\n"); return 1; }
    FILE* out = fopen("zeros_odlyzko.txt", "w");
    char line[256];
    int count = 0;
    while (fgets(line, sizeof(line), f)) {
        // Encontrar primeiro digito
        char* p = line;
        while (*p == ' ' || *p == '\t') p++;
        if (*p >= '0' && *p <= '9') {
            double val = atof(p);
            if (val > 10.0) {
                fprintf(out, "%.9f\n", val);
                count++;
            }
        }
    }
    fclose(f); fclose(out);
    printf("Extraidos %d zeros\n", count);
    return 0;
}

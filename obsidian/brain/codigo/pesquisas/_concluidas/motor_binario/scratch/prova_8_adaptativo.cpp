#include <iostream>
#include <vector>
#include <chrono>
#include <iomanip>

using namespace std;

const uint32_t SEGMENT_SIZE_BYTES = 32760; // 32KB (L1)
const uint32_t SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8;
const uint32_t ITERATIONS = 100000; // 100 mil janelas simuladas (~3.2 GB de dados varridos)

// Roda Primorial Base 30
const int SPOKES[8] = {1, 7, 11, 13, 17, 19, 23, 29};

int getBitPos(int rem) {
    for (int i = 0; i < 8; i++) {
        if (SPOKES[i] == rem) return i;
    }
    return -1;
}

void benchmarkPrime(uint32_t p) {
    // 1. Setup LUT Data
    struct Jump { uint32_t byteJump; uint8_t bitPos; };
    vector<Jump> jumps(8);
    for (int i = 0; i < 8; i++) {
        uint32_t multiple = p * SPOKES[i];
        jumps[i].byteJump = multiple / 30;
        jumps[i].bitPos = getBitPos(multiple % 30);
    }
    
    // 2. Setup Mask Data
    vector<uint8_t> mask(p, 0xFF);
    for (int i = 0; i < 8; i++) {
        uint32_t multiple = p * SPOKES[i];
        mask[multiple / 30] &= ~(1 << getBitPos(multiple % 30));
    }
    
    vector<uint8_t> window(SEGMENT_SIZE_BYTES, 0xFF);
    
    // --- TESTE A: LUT (SALTO) ---
    auto t0 = chrono::high_resolution_clock::now();
    uint64_t dummy = 0;
    for (uint32_t iter = 0; iter < ITERATIONS; iter++) {
        // Simulando a iteração dentro de uma janela com um offset simulado
        uint32_t currentCycleStart = 0;
        while (currentCycleStart < SEGMENT_SIZE_BYTES) {
            for (int j = 0; j < 8; j++) {
                uint32_t targetByte = currentCycleStart + jumps[j].byteJump;
                if (targetByte < SEGMENT_SIZE_BYTES) {
                    window[targetByte] &= ~(1 << jumps[j].bitPos);
                }
            }
            currentCycleStart += p;
        }
        dummy += window[0]; // Prevenir otimização excessiva
    }
    auto t1 = chrono::high_resolution_clock::now();
    double timeLUT = chrono::duration<double, std::milli>(t1 - t0).count();
    
    
    // --- TESTE B: CARIMBO BITWISE (MASCARA CICLICA) ---
    // Reseta janela
    fill(window.begin(), window.end(), 0xFF);
    
    auto t2 = chrono::high_resolution_clock::now();
    for (uint32_t iter = 0; iter < ITERATIONS; iter++) {
        uint32_t i = 0;
        // Otimização de loop sem '%'
        while (i + p <= SEGMENT_SIZE_BYTES) {
            for (uint32_t j = 0; j < p; j++) {
                window[i + j] &= mask[j];
            }
            i += p;
        }
        for (uint32_t j = 0; i < SEGMENT_SIZE_BYTES; i++, j++) {
            window[i] &= mask[j];
        }
        dummy += window[0]; // Prevenir otimização
    }
    auto t3 = chrono::high_resolution_clock::now();
    double timeMask = chrono::duration<double, std::milli>(t3 - t2).count();
    
    // Resultados
    double W_p = (double)SEGMENT_SIZE_BYTES / p;
    cout << " - Primo: " << left << setw(6) << p 
         << " | Razao W/p: " << right << setw(8) << fixed << setprecision(1) << W_p 
         << " | LUT: " << right << setw(6) << fixed << setprecision(1) << timeLUT << " ms"
         << " | Mascara: " << right << setw(6) << fixed << setprecision(1) << timeMask << " ms | ";
         
    if (timeMask < timeLUT) {
        cout << "[MASCARA VENCEU]" << endl;
    } else {
        cout << "[LUT VENCEU]" << endl;
    }
}

int main() {
    cout << "=== INICIANDO FASE 8: BUSCA DO LIMIAR ADAPTATIVO (W/p = T) ===" << endl;
    cout << "Simulando 100 Mil Janelas de " << SEGMENT_SIZE_BYTES / 1024.0 << " KB." << endl;
    cout << "Buscando o ponto onde o Salto (LUT) supera a Sobreposicao de Array (Mascara)." << endl << endl;
    
    uint32_t testPrimes[] = {7, 11, 17, 31, 101, 251, 503, 1009, 3001, 5003};
    for (uint32_t p : testPrimes) {
        benchmarkPrime(p);
    }
    
    cout << "\n=== PROVA CONCLUIDA ===" << endl;
    return 0;
}

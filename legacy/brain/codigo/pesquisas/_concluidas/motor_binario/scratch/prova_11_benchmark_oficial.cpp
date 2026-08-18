#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstring>
#include <iomanip>

using namespace std;

uint64_t countPrimes(uint64_t limit) {
    if (limit < 2) return 0;
    
    uint32_t SEGMENT_SIZE_BYTES = 32760; 
    uint32_t SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8;
    uint32_t SEGMENT_NUMBERS = SEGMENT_BITS * 2;
    
    uint32_t sqrtLimit = sqrt(limit);
    vector<uint8_t> isBasePrime(sqrtLimit + 1, 1);
    isBasePrime[0] = 0; 
    if (sqrtLimit >= 1) isBasePrime[1] = 0;
    
    vector<uint32_t> basePrimes;
    for (uint32_t p = 2; p <= sqrtLimit; p++) {
        if (isBasePrime[p]) {
            basePrimes.push_back(p);
            for (uint32_t i = p * p; i <= sqrtLimit; i += p) {
                isBasePrime[i] = 0;
            }
        }
    }
    
    vector<uint32_t> activePrimes;
    for (uint32_t p : basePrimes) {
        if (p >= 7) activePrimes.push_back(p);
    }
    
    uint32_t numActivePrimes = activePrimes.size();
    vector<int64_t> primeOffsets(numActivePrimes);
    for (uint32_t i = 0; i < numActivePrimes; i++) {
        uint64_t p = activePrimes[i];
        primeOffsets[i] = (p * p - 1) >> 1;
    }
    
    uint8_t molde30[15] = {0};
    for (uint32_t i = 0; i < 120; i++) {
        uint32_t num = 1 + i * 2;
        if (num % 3 != 0 && num % 5 != 0) {
            molde30[i >> 3] |= (1 << (i & 7));
        }
    }
    
    uint64_t window64[(SEGMENT_SIZE_BYTES / 8) + 2] = {0};
    uint8_t* window = (uint8_t*)window64;
    
    uint64_t totalPrimesCount = 0;
    if (limit >= 2) totalPrimesCount++;
    if (limit >= 3) totalPrimesCount++;
    if (limit >= 5) totalPrimesCount++;
    
    uint32_t numSegments = (limit + SEGMENT_NUMBERS - 1) / SEGMENT_NUMBERS;
    
    for (uint32_t s = 0; s < numSegments; s++) {
        uint64_t lowNum = (uint64_t)s * SEGMENT_NUMBERS;
        uint64_t highNum = min(lowNum + SEGMENT_NUMBERS, limit);
        uint32_t segmentMaxBit = (highNum - lowNum - 1) >> 1;
        
        for (uint32_t i = 0; i < SEGMENT_SIZE_BYTES; i += 15) {
            memcpy(&window[i], molde30, 15);
        }
        
        for (uint32_t i = 0; i < numActivePrimes; i++) {
            uint32_t p = activePrimes[i];
            int64_t offset = primeOffsets[i];
            
            while (offset <= segmentMaxBit) {
                window[offset >> 3] &= ~(1 << (offset & 7));
                offset += p;
            }
            primeOffsets[i] = offset - SEGMENT_BITS;
        }
        
        if (lowNum == 0) window[0] &= ~1;
        
        uint32_t maxByte = segmentMaxBit >> 3;
        if (maxByte < SEGMENT_SIZE_BYTES) {
            uint32_t limitBit = segmentMaxBit & 7;
            window[maxByte] &= (1 << (limitBit + 1)) - 1;
            memset(&window[maxByte + 1], 0, SEGMENT_SIZE_BYTES - (maxByte + 1));
        }
        
        uint32_t numWords = (maxByte + 8) / 8; 
        for (uint32_t w = 0; w < numWords; w++) {
            totalPrimesCount += __builtin_popcountll(window64[w]);
        }
    }
    
    return totalPrimesCount;
}

void runBenchmark(uint64_t limit, string label) {
    cout << " >> Benchmarking " << label << "..." << endl;
    
    auto t0 = chrono::high_resolution_clock::now();
    uint64_t count = countPrimes(limit);
    auto t1 = chrono::high_resolution_clock::now();
    
    double sec = chrono::duration<double>(t1 - t0).count();
    cout << "    [Motor V1] Primos: " << count << " | Tempo: " << fixed << setprecision(3) << sec << " segundos" << endl;
}

int main() {
    cout << "=== DUELO SINGLE-THREAD (Motor V1) ===" << endl;
    runBenchmark(1000000000ULL, "1 Bilhao (10^9)");
    runBenchmark(10000000000ULL, "10 Bilhoes (10^10)");
    return 0;
}

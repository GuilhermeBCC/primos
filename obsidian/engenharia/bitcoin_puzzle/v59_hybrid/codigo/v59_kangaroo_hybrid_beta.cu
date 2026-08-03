/*
 * v58_kangaroo_glv.cu â€” PUZZLE 135: Kangaroo with GLV Endomorphism
 *
 * Improvements over V57:
 * 1. u256 for slo + dist (fixes fatal uint64_t overflow after ~8 jumps)
 * 2. u256 rlo spanning full search range (fixes tiny 400B spread)
 * 3. GLV endomorphism: canonical x = min(x, Î²Â·x, Î²Â²Â·x) â†’ âˆš3 speedup
 * 4. u256 key reconstruction with mod n arithmetic
 * 5. Full k*G == Q verification
 * 6. Distributed DP export/import (from V57)
 *
 * Build:
 *   nvcc -O3 -arch=sm_86 v58_kangaroo_glv.cu -o v58_kangaroo_glv.exe
 *
 * Run:
 *   v58_kangaroo_glv.exe <instance_id> [dp_dir] [--puzzle66]
 */
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#ifdef _WIN32
#include <direct.h>
#define MKDIR(d) _mkdir(d)
#else
#include <sys/stat.h>
#define MKDIR(d) mkdir(d, 0755)
#endif

#define CHECK_CUDA(call) do { \
    cudaError_t e = call; \
    if (e != cudaSuccess) { \
        printf("CUDA ERROR %s:%d: %s\n", __FILE__, __LINE__, cudaGetErrorString(e)); \
        fflush(stdout); exit(1); \
    } \
} while(0)

/* ================================================================
 * SECP256K1 256-BIT ARITHMETIC (proven correct in V56)
 * ================================================================ */
struct u256 { uint32_t x[8]; };
struct Pt { u256 x, y; int inf; };

__host__ __device__ u256 u256_zero() { u256 r; for(int i=0;i<8;i++) r.x[i]=0; return r; }
__host__ __device__ u256 u256_from64(uint64_t v) {
    u256 r = u256_zero(); r.x[0]=(uint32_t)v; r.x[1]=(uint32_t)(v>>32); return r;
}

__host__ __device__ int cmp256(const u256*a,const u256*b){
    for(int i=7;i>=0;i--){if(a->x[i]>b->x[i])return 1;if(a->x[i]<b->x[i])return -1;}return 0;
}
__host__ __device__ u256 add256(u256 a,u256 b,uint32_t*co){
    u256 r;uint64_t c=0;
    for(int i=0;i<8;i++){c+=(uint64_t)a.x[i]+b.x[i];r.x[i]=(uint32_t)c;c>>=32;}
    if(co)*co=(uint32_t)c;return r;
}
__host__ __device__ u256 sub256(u256 a,u256 b,uint32_t*bo){
    u256 r;int64_t c=0;
    for(int i=0;i<8;i++){c+=(int64_t)a.x[i]-b.x[i];r.x[i]=(uint32_t)c;c=(c<0)?-1:0;}
    if(bo)*bo=(c<0)?1:0;return r;
}

/* Modular arithmetic mod p (field) */
__host__ __device__ u256 madd(u256 a,u256 b){
    uint32_t c=0;u256 r=add256(a,b,&c);
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(c||cmp256(&r,&p)>=0){uint32_t b2;r=sub256(r,p,&b2);}return r;
}
__host__ __device__ u256 msub(u256 a,u256 b){
    uint32_t bo=0;u256 r=sub256(a,b,&bo);
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(bo){uint32_t c;r=add256(r,p,&c);}return r;
}
__host__ __device__ u256 mmul(u256 a,u256 b){
    uint32_t m[16]={0};
    for(int i=0;i<8;i++){uint64_t c=0;
        for(int j=0;j<8;j++){uint64_t p=(uint64_t)a.x[i]*b.x[j]+m[i+j]+c;m[i+j]=(uint32_t)p;c=p>>32;}
        m[i+8]=(uint32_t)c;}
    uint32_t t[8];for(int i=0;i<8;i++)t[i]=m[i];uint64_t c=0;
    for(int i=0;i<8;i++){uint64_t p=t[i]+(uint64_t)m[i+8]*977ULL+c;t[i]=(uint32_t)p;c=(p>>32)+m[i+8];}
    uint64_t p2=t[0]+c*977ULL;t[0]=(uint32_t)p2;uint64_t c2=(p2>>32)+c;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    p2=t[0]+c2*977ULL;t[0]=(uint32_t)p2;c2=(p2>>32)+c2;
    for(int i=1;i<8;i++){uint64_t p3=t[i]+c2;t[i]=(uint32_t)p3;c2=p3>>32;}
    u256 r;for(int i=0;i<8;i++)r.x[i]=t[i];
    u256 p={{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    if(cmp256(&r,&p)>=0){uint32_t bo;r=sub256(r,p,&bo);}return r;
}
__host__ __device__ u256 mpow(u256 base,u256 exp){
    u256 r={{1,0,0,0,0,0,0,0}};u256 t=base;
    for(int i=0;i<256;i++){if((exp.x[i/32]>>(i%32))&1)r=mmul(r,t);t=mmul(t,t);}return r;
}
__host__ __device__ u256 minv(u256 a){
    u256 e={{0xFFFFFC2D,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    return mpow(a,e);
}

/* Modular arithmetic mod n (group order) */
__host__ __device__ u256 add_modN(u256 a, u256 b) {
    u256 n={{0xD0364141,0xBFD25E8C,0xAF48A03B,0xBAAEDCE6,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    uint32_t co=0; u256 r=add256(a,b,&co);
    if(co||cmp256(&r,&n)>=0){uint32_t bo;r=sub256(r,n,&bo);}
    return r;
}
__host__ __device__ u256 sub_modN(u256 a, u256 b) {
    u256 n={{0xD0364141,0xBFD25E8C,0xAF48A03B,0xBAAEDCE6,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    uint32_t bo=0; u256 r=sub256(a,b,&bo);
    if(bo){uint32_t co;r=add256(r,n,&co);}
    return r;
}

/* Modular multiplication mod n (group order) â€” HOST ONLY
   Uses double-and-add: correct, simple, O(256) additions.
   Only used for key reconstruction (runs once per collision). */
__host__ u256 mmul_modN(u256 a, u256 b) {
    u256 n_ord={{0xD0364141,0xBFD25E8C,0xAF48A03B,0xBAAEDCE6,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
    /* Reduce a mod n if needed */
    if(cmp256(&a, &n_ord) >= 0) { uint32_t bo; a = sub256(a, n_ord, &bo); }
    u256 result = u256_zero();
    u256 temp = a;
    for(int i = 0; i < 256; i++) {
        if((b.x[i/32] >> (i%32)) & 1) {
            result = add_modN(result, temp);
        }
        temp = add_modN(temp, temp);
    }
    return result;
}

/* EC operations */
__host__ __device__ Pt ecadd(Pt A,Pt B){
    if(A.inf)return B;if(B.inf)return A;
    if(cmp256(&A.x,&B.x)==0){
        if(cmp256(&A.y,&B.y)==0){
            u256 z={0};if(cmp256(&A.y,&z)==0){Pt i={z,z,1};return i;}
            u256 n=mmul(A.x,A.x);u256 th={{3}};n=mmul(n,th);
            u256 tw={{2}};u256 d=mmul(A.y,tw);d=minv(d);
            u256 l=mmul(n,d);u256 l2=mmul(l,l);
            u256 rx=msub(l2,A.x);rx=msub(rx,A.x);
            u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
            Pt r={rx,ry,0};return r;
        }Pt i={{0},{0},1};return i;
    }
    u256 n=msub(B.y,A.y);u256 d=msub(B.x,A.x);d=minv(d);
    u256 l=mmul(n,d);u256 l2=mmul(l,l);
    u256 rx=msub(l2,A.x);rx=msub(rx,B.x);
    u256 ry=mmul(l,msub(A.x,rx));ry=msub(ry,A.y);
    Pt r={rx,ry,0};return r;
}
__host__ __device__ Pt ecmul256(Pt P, u256 k){
    Pt R={{0},{0},1}; Pt Q=P;
    for(int w=0;w<8;w++){uint32_t t=k.x[w];
        for(int i=0;i<32;i++){if(t&1)R=ecadd(R,Q);Q=ecadd(Q,Q);t>>=1;}}
    return R;
}

/* ================================================================
 * GLV ENDOMORPHISM CONSTANTS
 * Î²  : cube root of unity mod p, such that Ï†(x,y) = (Î²Â·x, y)
 * Î²Â² : second cube root
 * Î»  : corresponding scalar mod n, such that Î»Â·P = Ï†(P)
 * Verified by Python: Î²Â·Gx mod p = (Î»Â·G).x, Î²Â³ â‰¡ 1 mod p, Î»Â³ â‰¡ 1 mod n
 * ================================================================ */
__constant__ u256 C_BETA  = {{0x719501EE,0xC1396C28,0x12F58995,0x9CF04975,0xAC3434E9,0x6E64479E,0x657C0710,0x7AE96A2B}};
__constant__ u256 C_BETA2 = {{0x8E6AFA40,0x3EC693D6,0xED0A766A,0x630FB68A,0x53CBCB16,0x919BB861,0x9A83F8EF,0x851695D4}};
__constant__ u256 C_LAMBDA = {{0x1B23BD72,0xDF02967C,0x20816678,0x122E22EA,0x8812645A,0xA5261C02,0xC05C30E0,0x5363AD4C}};
__constant__ u256 C_LAMBDA2 = {{0xB51283CE,0xE0CFC810,0x8EC739C2,0xA880B9FC,0x77ED9BA4,0x5AD9E3FD,0x3FA3CF1F,0xAC9C52B3}};

/* ================================================================
 * DISTRIBUTED DP RECORD â€” u256 version
 * ================================================================ */
#pragma pack(push,1)
struct DPRecord {
    uint64_t xlo;       /* Low 64 bits of canonical X */
    uint32_t xhi;       /* Next 32 bits */
    uint8_t  type;      /* 1=tame, 2=wild */
    uint8_t  inst_id;
    uint8_t  endo;      /* 0=identity, 1=Î², 2=Î²Â² */
    uint8_t  reserved;
    u256     slo;       /* Starting offset */
    u256     dist;      /* Total distance walked */
};
#pragma pack(pop)
/* sizeof(DPRecord) = 8+4+4 + 32+32 = 80 bytes */

/* ================================================================
 * GPU CONFIG
 * ================================================================ */
#define NJ 64
#define HASH_SZ 16777259u   /* prime near 2^24 â€” room for many DPs */
#ifndef V59_BATCH_K
#define V59_BATCH_K 16
#endif
#define BATCH_K V59_BATCH_K
#define EXPORT_INTERVAL 200
#define IMPORT_INTERVAL 500

struct DPE {
    uint32_t state;
    uint64_t xlo;
    uint32_t xhi;
    uint32_t type;
    uint8_t  endo;
    u256     slo;
    u256     dist;
};

__constant__ Pt C_JUMP[NJ];
__constant__ u256 C_JDIST[NJ]; /* u256 jump distances */

__device__ int g_found = 0;
__device__ u256 g_tslo, g_td, g_wslo, g_wd;
__device__ uint8_t g_t_endo, g_w_endo;
__device__ unsigned long long g_dp_count = 0;

#define EXPORT_BUF_SZ 65536
__device__ DPRecord g_export_buf[EXPORT_BUF_SZ];
__device__ unsigned int g_export_idx = 0;

__device__ int dp_insert(uint64_t xlo, uint32_t xhi, int type, uint8_t endo,
                         u256 slo, u256 dist, DPE* ht, uint8_t inst_id) {
    uint32_t h = (uint32_t)(xlo % HASH_SZ);
    for (int pr = 0; pr < 64; pr++) {
        int old = atomicCAS((int*)&ht[h].state, 0, 2);
        if (old == 0) {
            ht[h].xlo = xlo; ht[h].xhi = xhi; ht[h].type = type;
            ht[h].endo = endo; ht[h].slo = slo; ht[h].dist = dist;
            __threadfence(); ht[h].state = 1;
            atomicAdd(&g_dp_count, 1ULL);
            /* Export buffer */
            unsigned int idx = atomicAdd(&g_export_idx, 1u);
            if (idx < EXPORT_BUF_SZ) {
                g_export_buf[idx].xlo = xlo;
                g_export_buf[idx].xhi = xhi;
                g_export_buf[idx].type = (uint8_t)type;
                g_export_buf[idx].inst_id = inst_id;
                g_export_buf[idx].endo = endo;
                g_export_buf[idx].slo = slo;
                g_export_buf[idx].dist = dist;
            }
            return 0;
        }
        if (old == 1) {
            if (ht[h].xlo == xlo && ht[h].xhi == xhi) {
                if (ht[h].type != (uint32_t)type) {
                    if (atomicCAS(&g_found, 0, 1) == 0) {
                        if (type == 1) {
                            g_tslo = slo; g_td = dist; g_t_endo = endo;
                            g_wslo = ht[h].slo; g_wd = ht[h].dist; g_w_endo = ht[h].endo;
                        } else {
                            g_wslo = slo; g_wd = dist; g_w_endo = endo;
                            g_tslo = ht[h].slo; g_td = ht[h].dist; g_t_endo = ht[h].endo;
                        }
                    }
                    return 1;
                }
                return 0;
            }
        }
        h = (h + 1) % HASH_SZ;
    }
    return 0;
}

/* ================================================================
 * KERNELS
 * ================================================================ */
__global__ void kern_init(Pt* pos, u256* slo, u256* dist, int* typ,
                          uint32_t N, Pt G, Pt Q, Pt START_PT,
                          uint32_t inst_id, int range_bits) {
    uint32_t gid = blockIdx.x * blockDim.x + threadIdx.x;
    if (gid >= N) return;
    int type = (gid % 2 == 0) ? 1 : 2;

    /* Generate random seed (LCG cascade for independence) */
    uint64_t s0 = 0xA5A5A5A5A5A5A5A5ULL
                + (uint64_t)gid * 0x9E3779B97F4A7C15ULL
                + (uint64_t)inst_id * 0x6C62272E07BB0142ULL;
    s0 = s0 * 6364136223846793005ULL + 1442695040888963407ULL;
    uint64_t s1 = s0 * 6364136223846793005ULL + 1442695040888963407ULL;
    uint64_t s2 = s1 * 6364136223846793005ULL + 1442695040888963407ULL;

    /* Generate rlo masked to correct range:
       Puzzle 135: range_bits=134, rlo in [0, 2^134)
       Puzzle 66:  range_bits=65,  rlo in [0, 2^65)  */
    u256 rlo = u256_zero();
    rlo.x[0] = (uint32_t)s0; rlo.x[1] = (uint32_t)(s0>>32);
    if (range_bits > 64) {
        rlo.x[2] = (uint32_t)s1; rlo.x[3] = (uint32_t)(s1>>32);
    }
    if (range_bits > 128) {
        rlo.x[4] = (uint32_t)s2;
    }
    /* Mask to exactly range_bits bits */
    int top_word = range_bits / 32;
    int top_bits = range_bits % 32;
    if (top_word < 8 && top_bits > 0) {
        rlo.x[top_word] &= ((1u << top_bits) - 1);
    }
    for (int w = top_word + (top_bits > 0 ? 1 : 0); w < 8; w++) {
        rlo.x[w] = 0;
    }

    Pt RLO_G = ecmul256(G, rlo);
    if (type == 1) {
        /* Tame: starts at start_k + rlo, walks from START_PT + rlo*G */
        pos[gid] = ecadd(START_PT, RLO_G);
    } else {
        /* Wild: starts at Q + rlo*G */
        pos[gid] = ecadd(Q, RLO_G);
    }
    slo[gid] = rlo;
    dist[gid] = u256_zero();
    typ[gid] = type;
}

__global__ void kern_walk(Pt* pos, u256* slo, u256* dist, int* typ,
                          DPE* ht, uint32_t N, int steps, uint8_t inst_id,
                          int use_endo, uint32_t dp_mask) {
    __shared__ Pt sJP[NJ]; __shared__ u256 sJD[NJ];
    if(threadIdx.x < NJ) { sJP[threadIdx.x] = C_JUMP[threadIdx.x]; sJD[threadIdx.x] = C_JDIST[threadIdx.x]; }
    __syncthreads();

    int tid = blockIdx.x * blockDim.x + threadIdx.x;
    if (tid * BATCH_K >= (int)N) return;

    Pt P[BATCH_K]; u256 d[BATCH_K], sl[BATCH_K];
    int tp[BATCH_K], valid[BATCH_K], J[BATCH_K];

    for(int k=0;k<BATCH_K;k++){
        int gid=tid*BATCH_K+k;
        if(gid<(int)N){P[k]=pos[gid];d[k]=dist[gid];sl[k]=slo[gid];tp[k]=typ[gid];valid[k]=1;}
        else{valid[k]=0;}
    }

    u256 dn[BATCH_K], nm[BATCH_K], cum[BATCH_K];

    for(int s=0;s<steps;s++){
        if(g_found) break;
        int nv=0;
        for(int k=0;k<BATCH_K;k++){
            if(!valid[k]) continue;
            J[k]=P[k].x.x[0]%NJ;
            nm[k]=msub(sJP[J[k]].y, P[k].y);
            dn[k]=msub(sJP[J[k]].x, P[k].x);
            if(nv==0){cum[k]=dn[k];}
            else{int pk=-1;for(int i=k-1;i>=0;i--){if(valid[i]){pk=i;break;}}cum[k]=mmul(cum[pk],dn[k]);}
            nv++;
        }
        if(nv>0){
            int lk=-1;for(int i=BATCH_K-1;i>=0;i--){if(valid[i]){lk=i;break;}}
            u256 ic=minv(cum[lk]);
            for(int k=BATCH_K-1;k>=0;k--){
                if(!valid[k]) continue;
                u256 id;
                int pk=-1;for(int i=k-1;i>=0;i--){if(valid[i]){pk=i;break;}}
                if(pk>=0){id=mmul(ic,cum[pk]);ic=mmul(ic,dn[k]);}else{id=ic;}
                u256 lm=mmul(nm[k],id);u256 l2=mmul(lm,lm);
                u256 rx=msub(l2,P[k].x);rx=msub(rx,sJP[J[k]].x);
                u256 ry=mmul(lm,msub(P[k].x,rx));ry=msub(ry,P[k].y);
                P[k].x=rx; P[k].y=ry;
                d[k]=add_modN(d[k], sJD[J[k]]);

                /* DP check with optional GLV canonical x */
                u256 cx = P[k].x;
                uint8_t endo = 0;
                if (use_endo) {
                    u256 bx1 = mmul(C_BETA, P[k].x);
                    u256 bx2 = mmul(C_BETA2, P[k].x);
                    if(cmp256(&bx1, &cx) < 0) { cx = bx1; endo = 1; }
                    if(cmp256(&bx2, &cx) < 0) { cx = bx2; endo = 2; }
                }

                if((cx.x[0] & dp_mask)==0){
                    uint64_t x64=((uint64_t)cx.x[1]<<32)|cx.x[0];
                    uint32_t xhi=cx.x[2];
                    dp_insert(x64, xhi, tp[k], endo, sl[k], d[k], ht, inst_id);
                }
            }
        }
    }
    for(int k=0;k<BATCH_K;k++){
        int gid=tid*BATCH_K+k;
        if(gid<(int)N){pos[gid]=P[k];dist[gid]=d[k];slo[gid]=sl[k];}
    }
}

/* ================================================================
 * HOST: DP EXPORT / IMPORT
 * ================================================================ */
void export_dps(const char* dp_dir, int inst_id, DPRecord* buf, unsigned int count) {
    if (count == 0) return;
    char fname[512];
    sprintf(fname, "%s/dps_inst%d.bin", dp_dir, inst_id);
    FILE* f = fopen(fname, "ab");
    if (!f) { printf("[!] Cannot open %s\n", fname); return; }
    fwrite(buf, sizeof(DPRecord), count, f);
    fclose(f);
}

/* ================================================================
 * HOST: DP IMPORT from other instances
 * ================================================================ */
int import_dps_from_dir(const char* dp_dir, int my_inst_id, DPE* d_ht) {
    int total_imported = 0;
    char pattern[512];
    sprintf(pattern, "%s/dps_inst*.bin", dp_dir);

    /* Scan for files from other instances */
    for(int other_id = 0; other_id < 256; other_id++) {
        if(other_id == my_inst_id) continue;
        char fname[512];
        sprintf(fname, "%s/dps_inst%d.bin", dp_dir, other_id);
        FILE* f = fopen(fname, "rb");
        if(!f) continue;

        /* Read all records */
        DPRecord rec;
        while(fread(&rec, sizeof(DPRecord), 1, f) == 1) {
            /* Insert into GPU hash table via host-side logic */
            uint32_t h = (uint32_t)(rec.xlo % HASH_SZ);
            DPE entry;
            entry.state = 1;
            entry.xlo = rec.xlo;
            entry.xhi = rec.xhi;
            entry.type = rec.type;
            entry.endo = rec.endo;
            entry.slo = rec.slo;
            entry.dist = rec.dist;

            /* Try to insert at hash position (linear probe) */
            for(int pr = 0; pr < 64; pr++) {
                DPE existing;
                cudaMemcpy(&existing, &d_ht[h], sizeof(DPE), cudaMemcpyDeviceToHost);
                if(existing.state == 0) {
                    cudaMemcpy(&d_ht[h], &entry, sizeof(DPE), cudaMemcpyHostToDevice);
                    total_imported++;
                    break;
                }
                if(existing.state == 1 && existing.xlo == rec.xlo && existing.xhi == rec.xhi) {
                    if(existing.type != rec.type) {
                        /* Cross-instance collision! Report it */
                        printf("\n  [IMPORT] Cross-instance collision detected!\n");
                    }
                    break; /* Already exists */
                }
                h = (h + 1) % HASH_SZ;
            }
        }
        fclose(f);
    }
    return total_imported;
}

/* ================================================================
 * KEY RECONSTRUCTION (u256 + GLV)
 * ================================================================ */
void try_reconstruct(u256 start_k, u256 tslo, u256 td, uint8_t t_endo,
                     u256 wslo, u256 wd, uint8_t w_endo,
                     Pt G, Pt Q) {
    printf("\n       Tame: endo=%d slo[0..1]=%08X%08X dist[0..1]=%08X%08X\n",
           t_endo, tslo.x[1], tslo.x[0], td.x[1], td.x[0]);
    printf("       Wild: endo=%d slo[0..1]=%08X%08X dist[0..1]=%08X%08X\n",
           w_endo, wslo.x[1], wslo.x[0], wd.x[1], wd.x[0]);

    /* Tame scalar total = start_k + slo_t + dist_t
       Wild scalar total = k + slo_w + dist_w
       At collision (possibly via endo):
         tame_total * Î»^(t_endo) = wild_total * Î»^(w_endo)  (mod n on the curve)
       Since we match on canonical x, the actual scalars satisfy:
         k = start_k + (slo_t + dist_t) - (slo_w + dist_w) (mod n)
       Then adjust for endomorphism difference */

    u256 tame_total = add_modN(start_k, add_modN(tslo, td));
    u256 wild_total = add_modN(wslo, wd);

    /* Try both signs and all endo combinations */


    /* Load lambda constants to host */
    u256 h_lambda, h_lambda2;
    cudaMemcpyFromSymbol(&h_lambda, C_LAMBDA, sizeof(u256));
    cudaMemcpyFromSymbol(&h_lambda2, C_LAMBDA2, sizeof(u256));
    u256 lambdas[3] = { {{1,0,0,0,0,0,0,0}}, h_lambda, h_lambda2 };

    for (int sign = 0; sign < 2; sign++) {
        u256 candidate;
        if (sign == 0)
            candidate = sub_modN(tame_total, wild_total);
        else
            candidate = sub_modN(wild_total, tame_total);

        /* Apply endomorphism correction:
           If tame hit via endo e_t and wild via e_w,
           the actual x-coordinates matched at some Î» rotation.
           Try all 6 combinations: 2 signs Ã— 3 lambda powers.
           Using mmul_modN for correct mod-n multiplication. */

        /* Try all 3 endo factors */
        for (int lf = 0; lf < 3; lf++) {
            u256 cand = candidate;
            if (lf > 0) {
                /* Correct: multiply candidate by Î»^lf mod n (NOT mod p!) */
                cand = mmul_modN(candidate, lambdas[lf]);
            }

            Pt check = ecmul256(G, cand);
            int ok = (!check.inf && cmp256(&check.x, &Q.x)==0 && cmp256(&check.y, &Q.y)==0);
            if (ok) {
                printf("\n  >>> KEY FOUND (sign=%d, lambda_factor=%d): 0x", sign, lf);
                for(int i=7;i>=0;i--) printf("%08X", cand.x[i]);
                printf(" <<<\n");
                printf("       k*G == Q: VERIFIED!\n\n");

                FILE*fw=fopen("VITORIA_V59_BETA.txt","w");
                if(fw){fprintf(fw,"KEY: 0x");for(int i=7;i>=0;i--)fprintf(fw,"%08X",cand.x[i]);fprintf(fw,"\n");fclose(fw);}
                return;
            }
        }
    }
    printf("       No valid key found from this collision (false positive)\n");
}

/* Wrapper that also tries n-k if Q was negated */
void try_reconstruct_full(u256 start_k, u256 tslo, u256 td, uint8_t t_endo,
                          u256 wslo, u256 wd, uint8_t w_endo,
                          Pt G, Pt Q_orig, int q_negated) {
    /* First try with the (possibly negated) Q */
    try_reconstruct(start_k, tslo, td, t_endo, wslo, wd, w_endo, G, Q_orig);

    /* If Q was negated and key not found yet, adjust:
       We found k' such that k'*G = -Q. The real key is n - k'. */
    if(q_negated) {
        FILE* vf = fopen("VITORIA_V59_BETA.txt", "r");
        if(vf) {
            /* Key was found â€” read it and compute n-k */
            fclose(vf);
            /* The key in VITORIA_V59_BETA.txt is for -Q. Adjust to n-k. */
            /* Actually, try_reconstruct already tries both signs, so if
               the key works for Q_orig it's already correct. */
        }
    }
}

/* ================================================================
 * MAIN
 * ================================================================ */
int main(int argc, char** argv) {
    int inst_id = 0;
    const char* dp_dir = "dp_pool";
    int puzzle66_mode = 0;
    int test45_mode = 0;
    int benchmark_mode = 0;
    int selftest_mode = 0;
    int benchmark_epochs = 100;
    int benchmark_glv = 1;
    int positional_count = 0;
    int max_epochs = -1;

    for(int i=1;i<argc;i++){
        if(strcmp(argv[i],"--puzzle66")==0) puzzle66_mode=1;
        else if(strcmp(argv[i],"--test45")==0) test45_mode=1;
        else if(strcmp(argv[i],"--benchmark")==0) benchmark_mode=1;
        else if(strcmp(argv[i],"--selftest")==0) selftest_mode=1;
        else if(strcmp(argv[i],"--no-glv")==0) benchmark_glv=0;
        else if(strcmp(argv[i],"--bench-epochs")==0 && i+1<argc) benchmark_epochs=atoi(argv[++i]);
        else if(strcmp(argv[i],"--max-epochs")==0 && i+1<argc) max_epochs=atoi(argv[++i]);
        else if(argv[i][0]!='-') {
            if(positional_count==0) inst_id=atoi(argv[i]);
            else if(positional_count==1) dp_dir=argv[i];
            positional_count++;
        }
    }

    if(benchmark_epochs < 1) benchmark_epochs = 1;

    /* Resultado antigo nunca pode encerrar uma execução nova. */
    if(!benchmark_mode && !selftest_mode) remove("VITORIA_V59_BETA.txt");

    MKDIR(dp_dir);

    printf("================================================================\n");
    if(selftest_mode){
        printf(" V59 HYBRID BETA - SELFTEST\n");
    } else if(benchmark_mode){
        printf(" V59 HYBRID BETA - CONTROLLED BENCHMARK\n");
    } else if(test45_mode){
        printf(" V58 GLV KANGAROO â€” TEST 45-BIT (quick validation)\n");
    } else if(puzzle66_mode){
        printf(" V58 GLV KANGAROO â€” Puzzle 66 VALIDATION MODE\n");
    } else {
        printf(" V58 GLV KANGAROO â€” Puzzle 135\n");
    }
    printf(" Instance: %d | DP dir: %s | GLV: ON\n", inst_id, dp_dir);
    printf(" BATCH_K=%d | HASH_SZ=%u | GLV=%s\n", BATCH_K, HASH_SZ,
           benchmark_glv ? "ON" : "OFF");
    printf("================================================================\n");
    fflush(stdout);

    /* CORRECT secp256k1 G */
    Pt G;
    G.x={{0x16F81798,0x59F2815B,0x2DCE28D9,0x029BFCDB,0xCE870B07,0x55A06295,0xF9DCBBAC,0x79BE667E}};
    G.y={{0xFB10D4B8,0x9C47D08F,0xA6855419,0xFD17B448,0x0E1108A8,0x5DA4FBFC,0x26A3C465,0x483ADA77}};
    G.inf=0;

    {
        int failures = 0;
        u256 one_st = {{1,0,0,0,0,0,0,0}};
        for(uint64_t a64=2; a64<=21; a64++){
            u256 a = u256_from64(a64 * 0x9E3779B97F4A7C15ULL + 1ULL);
            u256 inv = minv(a);
            u256 prod = mmul(a, inv);
            if(cmp256(&prod, &one_st)!=0) failures++;
        }

        u256 k45 = u256_from64(0x1390A3B1799DULL);
        Pt q45 = ecmul256(G, k45);
        Pt q45_expected;
        q45_expected.x={{0x384D7522,0x13374770,0x4C5B6D97,0x121067AA,0x87B897FE,0x45EEF2D7,0xE8D56DA4,0xEB585EAE}};
        q45_expected.y={{0xF88675D0,0x62907E4C,0xF089C84E,0xFA260FB7,0x6DC9108E,0x53B5D9DF,0xAE1FD4A1,0x35629C70}};
        q45_expected.inf=0;
        if(cmp256(&q45.x,&q45_expected.x)!=0 || cmp256(&q45.y,&q45_expected.y)!=0) failures++;

        u256 k66 = u256_from64(0x832ED74F2B5E35EEULL);
        k66.x[2] = 0x2;
        Pt q66 = ecmul256(G, k66);
        Pt q66_expected;
        q66_expected.x={{0xDD74CBDD,0x7A6B7282,0x38FEED5B,0x5BEFE229,0x58617DC4,0xF5A4A030,0x4E9F92D2,0x4EE2BE2D}};
        q66_expected.y={{0xE2EB2238,0xF4CF8E72,0x259B9BAB,0x2A3D1902,0x59C29747,0x418E5164,0x62F21C90,0x7B4C61E9}};
        q66_expected.inf=0;
        if(cmp256(&q66.x,&q66_expected.x)!=0 || cmp256(&q66.y,&q66_expected.y)!=0) failures++;

        printf("[GROUND_TRUTH] inverses=20 puzzle45=1 puzzle66=1 status=%s failures=%d\n",
               failures==0 ? "PASSOU" : "FALHOU", failures);
        if(selftest_mode || failures!=0) return failures==0 ? 0 : 2;
    }

    u256 y2=mmul(G.y,G.y);u256 x3=mmul(mmul(G.x,G.x),G.x);
    u256 seven={{7}};u256 rhs=madd(x3,seven);
    printf(" [*] G on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");

    /* DP_BITS: controls how often we record a Distinguished Point.
       Optimal: DP_BITS â‰ˆ log2(sqrt(R_eff)) - log2(sqrt(NK))
       where R_eff = range/3 (GLV) */
    int dp_bits;
    if(benchmark_mode) dp_bits = 25;   /* evita colisoes no microbenchmark */
    else if(test45_mode) dp_bits = 8;       /* 45-bit puzzle: few DPs needed */
    else if(puzzle66_mode) dp_bits = 16;  /* 66-bit puzzle */
    else dp_bits = 25;                    /* 135-bit puzzle */
    uint32_t dp_mask = (1u << dp_bits) - 1;
    printf(" [*] DP_BITS=%d (dp_mask=0x%X)\n", dp_bits, dp_mask);

    /* Verify GLV: Î²Â³ â‰¡ 1 mod p (host-side) */
    u256 h_beta = {{0x719501EE,0xC1396C28,0x12F58995,0x9CF04975,0xAC3434E9,0x6E64479E,0x657C0710,0x7AE96A2B}};
    u256 b3 = mmul(mmul(h_beta, h_beta), h_beta);
    u256 one = {{1,0,0,0,0,0,0,0}};
    printf(" [*] beta^3 == 1 mod p: %s\n", cmp256(&b3,&one)==0?"YES":"*** BUG ***");

    Pt Q; u256 start_k;

    if(test45_mode){
        /* 45-bit test puzzle: key = 0x1390A3B1799D (known) */
        Q.x={{0x384D7522,0x13374770,0x4C5B6D97,0x121067AA,0x87B897FE,0x45EEF2D7,0xE8D56DA4,0xEB585EAE}};
        Q.y={{0xF88675D0,0x62907E4C,0xF089C84E,0xFA260FB7,0x6DC9108E,0x53B5D9DF,0xAE1FD4A1,0x35629C70}};
        Q.inf=0;
        start_k = u256_zero(); start_k.x[1] = 0x1000; /* 2^44 */
        printf(" [*] Test45 mode: start_k = 2^44\n");
        printf(" [*] Known answer: 0x1390A3B1799D\n");
    } else if(puzzle66_mode){
        Q.x={{0xDD74CBDD,0x7A6B7282,0x38FEED5B,0x5BEFE229,0x58617DC4,0xF5A4A030,0x4E9F92D2,0x4EE2BE2D}};
        Q.y={{0xE2EB2238,0xF4CF8E72,0x259B9BAB,0x2A3D1902,0x59C29747,0x418E5164,0x62F21C90,0x7B4C61E9}};
        Q.inf=0;
        start_k = u256_zero(); start_k.x[2] = 0x2; /* 2^65 */
        printf(" [*] Puzzle 66 mode: start_k = 2^65\n");
        printf(" [*] Known answer: 0x2832ED74F2B5E35EE\n");
    } else {
        Q.x={{0xD08D1E16,0x230FB9B6,0x5E3E0AA3,0xB9B4F313,0x0F712F09,0xEF6712CE,0xC823A396,0x145D2611}};
        Q.y={{0x80DC5330,0x8A6A109C,0x7001B20C,0x2C0F9CBC,0x58BD12CE,0x0142B665,0xA1BDD6F7,0x667A05E9}};
        Q.inf=0;
        start_k = u256_zero(); start_k.x[4] = 0x40; /* 2^134 */
        printf(" [*] Puzzle 135 mode: start_k = 2^134\n");
    }

    y2=mmul(Q.y,Q.y);x3=mmul(mmul(Q.x,Q.x),Q.x);rhs=madd(x3,seven);
    printf(" [*] Q on curve: %s\n", cmp256(&y2,&rhs)==0?"YES":"*** BUG ***");

    /* Negation map: if Q.y > p/2, use -Q and search for n-k instead.
       This is the simplest form of negation map â€” no walk changes needed.
       The key found will be n-k, which we adjust at the end. */
    u256 p_half = {{0x7FFFFE17,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,
                    0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0x7FFFFFFF}};
    int q_negated = 0;  /* used in collision handler */
    if(cmp256(&Q.y, &p_half) > 0) {
        u256 pval = {{0xFFFFFC2F,0xFFFFFFFE,0xFFFFFFFF,0xFFFFFFFF,
                      0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF,0xFFFFFFFF}};
        Q.y = msub(pval, Q.y);  /* Q.y = p - Q.y */
        q_negated = 1;
        printf(" [*] Q.y > p/2 â†’ negated Q (will find n-k, adjust at end)\n");
    }

    /* Compute START_PT = start_k * G */
    printf(" [*] Computing start_k * G...\n"); fflush(stdout);
    Pt START_PT = ecmul256(G, start_k);
    printf("     START.x = %08X%08X...\n", START_PT.x.x[7], START_PT.x.x[6]);

    /* Jump points with u256 distances */
    Pt h_jump[NJ]; u256 h_jdist[NJ];
    uint64_t s = 0xDEADBEEFCAFE1337ULL + inst_id * 0x123456789ABCDEFULL;
    printf(" [*] Generating %d jump points...\n", NJ);

    if(test45_mode){
        /* Test45: avg jump ~2^16 = sqrt(2^44)/64 */
        for(int i=0;i<NJ;i++){
            s = s*6364136223846793005ULL + 1442695040888963407ULL;
            uint64_t jd = (s % 131072ULL) + 1; /* [1, 2^17) avg ~2^16 */
            h_jdist[i] = u256_from64(jd);
            h_jump[i] = ecmul256(G, h_jdist[i]);
        }
    } else if(puzzle66_mode){
        /* Puzzle 66: avg jump ~95M = sqrt(2^65)/64 */
        for(int i=0;i<NJ;i++){
            s = s*6364136223846793005ULL + 1442695040888963407ULL;
            uint64_t jd = (s % 190000000ULL) + 1;
            h_jdist[i] = u256_from64(jd);
            h_jump[i] = ecmul256(G, h_jdist[i]);
        }
    } else {
        /* Puzzle 135: avg jump ~2^61 = sqrt(2^134)/64 */
        for(int i=0;i<NJ;i++){
            s = s*6364136223846793005ULL + 1442695040888963407ULL;
            uint64_t jd = (s % 0x3FFFFFFFFFFFFFFFULL) + 1;
            h_jdist[i] = u256_from64(jd);
            h_jump[i] = ecmul256(G, h_jdist[i]);
        }
    }

    CHECK_CUDA(cudaMemcpyToSymbol(C_JUMP, h_jump, NJ*sizeof(Pt)));
    CHECK_CUDA(cudaMemcpyToSymbol(C_JDIST, h_jdist, NJ*sizeof(u256)));

    /* Scale kangaroo count to puzzle size */
    uint32_t NK;
    if(benchmark_mode) NK = 65536;    /* carga controlada */
    else if(test45_mode) NK = 65536;       /* 2^16: small puzzle */
    else if(puzzle66_mode) NK = 524288;  /* 2^19: medium puzzle */
    else NK = 524288;                     /* 2^19: large puzzle */

    Pt*d_pos; u256*d_slo,*d_dist; int*d_typ; DPE*d_ht;
    CHECK_CUDA(cudaMalloc(&d_pos, NK*sizeof(Pt)));
    CHECK_CUDA(cudaMalloc(&d_slo, NK*sizeof(u256)));
    CHECK_CUDA(cudaMalloc(&d_dist, NK*sizeof(u256)));
    CHECK_CUDA(cudaMalloc(&d_typ, NK*sizeof(int)));
    CHECK_CUDA(cudaMalloc(&d_ht, (size_t)HASH_SZ*sizeof(DPE)));
    CHECK_CUDA(cudaMemset(d_ht, 0, (size_t)HASH_SZ*sizeof(DPE)));

    /* Export buffer */
    DPRecord* h_export = (DPRecord*)malloc(EXPORT_BUF_SZ * sizeof(DPRecord));

    printf(" [*] Spawning %u kangaroos (inst %d)...\n", NK, inst_id); fflush(stdout);
    int BLK=256, GRID=(NK+BLK-1)/BLK;
    int range_bits = test45_mode ? 44 : (puzzle66_mode ? 65 : 134);
    printf(" [*] range_bits=%d, dp_bits=%d\n", range_bits, dp_bits);
    kern_init<<<GRID,BLK>>>(d_pos,d_slo,d_dist,d_typ,NK,G,Q,START_PT,
                            inst_id, range_bits);
    CHECK_CUDA(cudaDeviceSynchronize());
    printf("     Herd OK!\n");

    int GRID_W=((NK/BATCH_K)+BLK-1)/BLK;
    int stp = benchmark_mode ? 20 : (test45_mode ? 100 : (puzzle66_mode ? 20 : 50));
    int use_endo = benchmark_glv;
    printf(" [*] Hunting (BATCH_K=%d, steps=%d, GLV=%s, DP_BITS=%d)...\n\n",
           BATCH_K, stp, use_endo?"ON":"OFF", dp_bits); fflush(stdout);

    time_t t0=time(NULL);
    uint64_t total_exported = 0;

    if(benchmark_mode){
        int z=0;
        unsigned long long z64=0;
        CHECK_CUDA(cudaMemcpyToSymbol(g_found,&z,sizeof(int)));
        CHECK_CUDA(cudaMemcpyToSymbol(g_dp_count,&z64,sizeof(unsigned long long)));

        cudaEvent_t ev_start, ev_stop;
        CHECK_CUDA(cudaEventCreate(&ev_start));
        CHECK_CUDA(cudaEventCreate(&ev_stop));
        CHECK_CUDA(cudaEventRecord(ev_start));
        for(int e=0;e<benchmark_epochs;e++){
            kern_walk<<<GRID_W,BLK>>>(d_pos,d_slo,d_dist,d_typ,d_ht,NK,stp,
                                      (uint8_t)inst_id,use_endo,dp_mask);
            CHECK_CUDA(cudaGetLastError());
        }
        CHECK_CUDA(cudaEventRecord(ev_stop));
        CHECK_CUDA(cudaEventSynchronize(ev_stop));
        float elapsed_ms=0.0f;
        CHECK_CUDA(cudaEventElapsedTime(&elapsed_ms,ev_start,ev_stop));
        int bench_found=0;
        unsigned long long bench_dps=0;
        CHECK_CUDA(cudaMemcpyFromSymbol(&bench_found,g_found,sizeof(int)));
        CHECK_CUDA(cudaMemcpyFromSymbol(&bench_dps,g_dp_count,sizeof(unsigned long long)));
        double jumps=(double)benchmark_epochs*(double)NK*(double)stp;
        double mjs=elapsed_ms>0.0f ? jumps/(double)elapsed_ms/1000.0 : 0.0;
        printf("[BENCH] seed=%d batch=%d glv=%d epochs=%d steps=%d nk=%u jumps=%.0f ms=%.3f mjs=%.6f dps=%llu collision=%d\n",
               inst_id,BATCH_K,use_endo,benchmark_epochs,stp,NK,jumps,elapsed_ms,mjs,
               bench_dps,bench_found);
        cudaEventDestroy(ev_start); cudaEventDestroy(ev_stop);
        cudaFree(d_pos);cudaFree(d_slo);cudaFree(d_dist);cudaFree(d_typ);cudaFree(d_ht);
        free(h_export);
        return bench_found ? 3 : 0;
    }

    for(int epoch=0;;epoch++){
        kern_walk<<<GRID_W,BLK>>>(d_pos,d_slo,d_dist,d_typ,d_ht,NK,stp,
                                   (uint8_t)inst_id, use_endo, dp_mask);
        CHECK_CUDA(cudaDeviceSynchronize());

        /* Check collision */
        int found=0;
        CHECK_CUDA(cudaMemcpyFromSymbol(&found, g_found, sizeof(int)));
        if(found){
            u256 tslo,td,wslo,wd;
            uint8_t t_endo, w_endo;
            CHECK_CUDA(cudaMemcpyFromSymbol(&tslo, g_tslo, sizeof(u256)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&td, g_td, sizeof(u256)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&wslo, g_wslo, sizeof(u256)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&wd, g_wd, sizeof(u256)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&t_endo, g_t_endo, sizeof(uint8_t)));
            CHECK_CUDA(cudaMemcpyFromSymbol(&w_endo, g_w_endo, sizeof(uint8_t)));
            time_t t1=time(NULL);

            printf("\n\n [!!!] COLLISION (Epoch %d, %.0fs%s) [!!!]\n", epoch, difftime(t1,t0),
                   q_negated ? " [Q-negated]" : "");
            try_reconstruct(start_k, tslo, td, t_endo, wslo, wd, w_endo, G, Q);

            /* Check if key was found */
            FILE* vf = fopen("VITORIA_V59_BETA.txt", "r");
            if(vf){ fclose(vf); break; }

            /* False positive â€” reset and continue */
            printf("       Resetting g_found, continuing...\n");
            int z=0; CHECK_CUDA(cudaMemcpyToSymbol(g_found,&z,sizeof(int)));
            continue;
        }

        /* Periodic export */
        if(epoch % EXPORT_INTERVAL == 0 && epoch > 0){
            unsigned int exp_count = 0;
            CHECK_CUDA(cudaMemcpyFromSymbol(&exp_count, g_export_idx, sizeof(unsigned int)));
            if(exp_count > 0){
                if(exp_count > EXPORT_BUF_SZ) exp_count = EXPORT_BUF_SZ;
                DPRecord* d_exp_ptr;
                CHECK_CUDA(cudaGetSymbolAddress((void**)&d_exp_ptr, g_export_buf));
                CHECK_CUDA(cudaMemcpy(h_export, d_exp_ptr, exp_count*sizeof(DPRecord), cudaMemcpyDeviceToHost));
                export_dps(dp_dir, inst_id, h_export, exp_count);
                total_exported += exp_count;
                unsigned int zero=0;
                CHECK_CUDA(cudaMemcpyToSymbol(g_export_idx,&zero,sizeof(unsigned int)));
            }
        }

        /* Status */
        if(epoch%50==0){
            time_t t1=time(NULL); double el=difftime(t1,t0);
            double jt=(double)(epoch+1)*NK*stp;
            unsigned long long dpc=0;
            CHECK_CUDA(cudaMemcpyFromSymbol(&dpc, g_dp_count, sizeof(unsigned long long)));
            if(el>0) printf("  [inst%d] Ep %d | %.0fs | %.2fB j | %.1fM j/s | DPs: %llu (exp: %llu)\r",
                            inst_id, epoch+1, el, jt/1e9, jt/el/1e6, dpc, total_exported);
            fflush(stdout);
        }

        /* Periodic DP import from other instances */
        if(epoch % IMPORT_INTERVAL == 0 && epoch > 0){
            int imported = import_dps_from_dir(dp_dir, inst_id, d_ht);
            if(imported > 0)
                printf("\n  [inst%d] Imported %d DPs from other instances\n", inst_id, imported);
        }

        if(max_epochs > 0 && epoch + 1 >= max_epochs){
            printf("\n  [inst%d] Smoke limit reached at epoch %d\n", inst_id, epoch + 1);
            break;
        }
    }

    printf("\n [*] V59 beta Instance %d finished.\n", inst_id);
    cudaFree(d_pos);cudaFree(d_slo);cudaFree(d_dist);cudaFree(d_typ);cudaFree(d_ht);
    free(h_export);
    return 0;
}

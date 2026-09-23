#include <cstdio>
#include <vector>
int main(){ long long ps[]={181,11833,12721,28807,3381727}; for(long long p:ps){ std::vector<int> sq(p,0); for(long long y=0;y<p;y++) sq[(y*y)%p]++; long long n=1; for(long long x=0;x<p;x++) n+=sq[((x*x%p)*x+7)%p]; printf("p=%lld #E=%lld\n",p,n);} }

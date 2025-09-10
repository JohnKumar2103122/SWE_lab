#include <iostream>
#include <cmath>
using namespace std;

int rec(int x, int n, int num) {
    int power = pow(num, n);
    
    if (power == x) {
        return 1;  
    }
    if (power > x) {
        return 0;  
    }

    return rec(x - power, n, num + 1) + rec(x, n, num + 1);
}

int main() {
    int x, n;
    cin >> x >> n;
    cout << rec(x, n, 1) << endl;
}
#include <bits/stdc++.h>
using namespace std;

int A[1005], C[1005];
int dp[1005];

int main() {
    int T;
    cin >> T;

    while (T--) {
        int N, V;
        cin >> N >> V;

        for (int i = 1; i <= N; i++) {
            cin >> A[i];
        }

        for (int i = 1; i <= N; i++) {
            cin >> C[i];
        }

        for (int j = 0; j <= V; j++) {
            dp[j] = 0;
        }

        for (int i = 1; i <= N; i++) {
            for (int j = V; j >= A[i]; j--) {
                dp[j] = max(dp[j], dp[j - A[i]] + C[i]);
            }
        }

        cout << dp[V] << endl;
    }

    return 0;
}
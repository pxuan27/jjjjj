#include <bits/stdc++.h>

using namespace std;
int n, k, a[25], x[25];
bool ok;
void Try(int i, int sum)
{
    if (sum == k) 
    {
        cout << "[";
        bool first = true;
        for (int j = 0; j < n; j++)
        {
            if (x[j] == 1)
            {
                if (!first) cout << " ";
                cout << a[j];
                first = false;
            }
}
        cout << "] ";
        ok = true;
        return;
    }
    if (i == n || sum > k) return;
    for (int m = 1; m >= 0; m--)
        {
            if (m)
            {
                x[i] = m;
                Try(i + 1, sum + a[i]);
                x[i] = 0;
            }
            else
            {
                Try(i + 1, sum);
            }
        }
}    
int main() 
{
    int t;
    cin >> t;
    while (t--)
    {
        cin >> n >> k;
        ok = false;
        for (int i = 0; i < n; i++)
        {
            cin >> a[i];
        }
        sort(a, a +n );
        Try(0, 0);
        if (!ok) cout << -1;
        cout << "\n";
    }
}
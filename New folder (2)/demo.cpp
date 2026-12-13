#include <bits/stdc++.h>

using namespace std;
int n, m, k, x[100];
string a[100];
void Try(int i, int start)
{
    if (i == k)
    {
        for (int j = 0; j <= m; j++)
        if (x[j]) 
        {
            cout << a[j] << " ";
        }

        cout << '\n';
        return;
    }
    for (int j = start; j <= m; j++)
    {
        if (!x[j])
        {
            x[j] = 1;   
            Try(i+1, j + 1);
            x[j] = 0;
        }
    }
    
}
int main() 
{
    cin >> n >> k;
    for (int i = 0; i < n; i++)
    {
        cin >> a[i];
    }
    sort(a, a + n);

    for (int i = 1; i < n; i++)
    {
        if(a[i] != a[m]) 
        {
            m++;
            a[m] = a[i];
        }
    }
    
    Try(0, 0);
    
}
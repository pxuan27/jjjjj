#include <bits/stdc++.h>

using namespace std;
int n, k, a[25], x[25], kq;
string res[1100000];
bool ok;
void Try(int i, int len, int prev)
{
    if (i == n) 
    {
        if (len >= 2)
        {
            string s;
            for (int j = 0; j < n; j++)
            {
                if (x[j]) 
                {
                    if (s != "") s += " ";
                    s += to_string(a[j]);
                }
                
            }
            res[kq++] = s;
        }

        return;
    }
    for (int m = 1; m >= 0; m--)
        {
            if (m)
            {
                if (a[i] > prev)
                {
                    x[i] = 1;
                    Try (i + 1, len + 1 , a[i]);
                    x[i] = 0;
                }
            }
            else
            {
                 Try (i + 1, len , prev);
            }
        }
}    
int main() 
{
    cin >> n;
    for (int i = 0; i < n; i++)
    {
        cin >> a[i];
    }
    Try(0, 0, 0);
    sort(res, res + kq);
    for (int i = 0; i < kq; i++)
    {
        cout << res[i] << '\n';
    }
    
}
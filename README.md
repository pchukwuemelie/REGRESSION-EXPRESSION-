# REGRESSION-EXPRESSION-

1. Visa
^4[0-9]{12}(?:[0-9]{3})?$

^4 → Must start with 4
[0-9]{12} → Followed by 12 digits
(?:[0-9]{3})? → Optional 3 more digits (so total is 13 or 16 digits)
$ → End of string

2. Mastercard
^(5[1-5][0-9]{14}|2[2-7][0-9]{14})$

5[1-5] → Starts with 51–55
OR 2[2-7] → Starts with 2221–2720 range (simplified here)
[0-9]{14} → Remaining digits to make 16 total

3. American Express (Amex)
^3[47][0-9]{13}$

^3 → Starts with 3
[47] → Next digit must be 4 or 7
[0-9]{13} → Total length = 15 digits

4. Discover
^6(?:011|5[0-9]{2})[0-9]{12}$

^6 → Starts with 6
(?:011|5[0-9]{2}) → Either 6011 or 65xx
[0-9]{12} → Remaining digits (total 16 digits)
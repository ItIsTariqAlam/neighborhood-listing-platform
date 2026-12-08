\# Security Tests



\## Anonymous User



Attempt:

Read approved listing



Expected:

Allowed



Result:

Allowed ✅



\---



Attempt:

Read unapproved listing



Expected:

Denied



Result:

Denied ✅



\---



\## Owner



Attempt:

Edit own listing



Expected:

Allowed



Result:

Allowed ✅



\---



\## Other User



Attempt:

Edit another user's listing



Expected:

Denied



Result:

Denied ✅



\---



\## Service Role



Attempt:

Read all listings



Expected:

Allowed



Result:

Allowed ✅


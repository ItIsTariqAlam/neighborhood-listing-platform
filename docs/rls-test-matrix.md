\# RLS Test Matrix



\## Properties Table



| User Type | Read Approved Listing | Read Unapproved Listing | Edit Own Listing | Edit Another User's Listing |

|------------|----------------------|-------------------------|------------------|----------------------------|

| Anonymous | ✅ Allowed | ❌ Denied | ❌ Denied | ❌ Denied |

| Owner | ✅ Allowed | ✅ Allowed (own record) | ✅ Allowed | ❌ Denied |

| Other Authenticated User | ✅ Allowed | ❌ Denied | ❌ Denied | ❌ Denied |

| Service Role | ✅ Allowed | ✅ Allowed | ✅ Allowed | ✅ Allowed |



\---



\## Sponsors Table



| User Type | Read Active Sponsor | Read Inactive Sponsor | Edit Sponsor |

|------------|--------------------|-----------------------|--------------|

| Anonymous | ✅ Allowed | ❌ Denied | ❌ Denied |

| Authenticated User | ✅ Allowed | ❌ Denied | ❌ Denied |

| Service Role | ✅ Allowed | ✅ Allowed | ✅ Allowed |



\---



\## Inquiries Table



| User Type | Create Inquiry | Read Own Inquiry | Read Other User Inquiry |

|------------|----------------|------------------|-------------------------|

| Anonymous | ❌ Denied | ❌ Denied | ❌ Denied |

| Owner | ✅ Allowed | ✅ Allowed | ❌ Denied |

| Other Authenticated User | ✅ Allowed | ✅ Allowed (own only) | ❌ Denied |

| Service Role | ✅ Allowed | ✅ Allowed | ✅ Allowed |


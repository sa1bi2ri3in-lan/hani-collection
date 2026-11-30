# HANI COLLECTION Website

Website-kan wuxuu leeyahay:
- Bog macaamiil oo Af-Soomaali ah
- Midabada Purple, White iyo Gold
- Alaab iyo qaybo kala duwan
- Dalab WhatsApp: +252 61 6303557
- Facebook: https://www.facebook.com/hani.burjiite.7
- Admin login, ku darid/wax-ka-beddelid/tirtirid alaab
- Supabase database iyo sawir kaydin

## Dejinta Supabase (hal mar)

1. Samee project cusub: https://supabase.com/dashboard
2. Fur SQL Editor, ku dheji dhammaan `supabase-setup.sql`, kadib Run.
3. Fur Storage, samee bucket la yiraahdo `product-images`, dooro Public bucket.
4. Fur Authentication > Users, dooro Add user, samee email iyo password adag oo maamulka ah.
5. Haddii aadan rabin in qof kale iskiis isu diiwaangeliyo, Authentication > Settings ka dami Allow new users to sign up (wording-ku wuu kala duwanaan karaa).
6. Project Settings > API ka soo qaado Project URL iyo anon/public key.
7. Ku buuxi `config.js` labada meelood:
   - `KU_DAR_SUPABASE_PROJECT_URL`
   - `KU_DAR_SUPABASE_ANON_PUBLIC_KEY`
   WALIGAA ha gelin `service_role` key website-ka.
8. Tijaabi `index.html` iyo `admin.html` adigoo website-ka ku furaya hosting static ah.

## Soo gelinta internet-ka
Ku upload garee dhammaan folder-kan hosting static ah sida Netlify, Vercel ama hosting-ka aad isticmaasho. Ha upload-gareyn `config.js` ilaa aad ku buuxiso URL iyo anon key-ga project-kaaga.

## Amniga
- Admin login wuxuu isticmaalaa Supabase Auth.
- Samee hal admin user oo keliya, hana la wadaagin password-ka.
- RLS policies waxay oggolaanayaan dadweynaha inay akhriyaan alaabta firfircoon; dadka login-ka lehna inay maamulaan alaabta. Haddii aad u baahan tahay shaqaale badan ama roles kala duwan, policy-ga waa in la sii adkeeyo.
- Ha ku qorin xog sir ah, service_role key ama password gudaha JavaScript.

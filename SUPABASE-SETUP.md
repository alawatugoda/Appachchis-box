# 🗄️ Supabase Setup — අප්පච්චිගේ පෙට්ටිය

මේ පියවර ටික එක පාරක් විතරයි කරන්න ඕනේ. විනාඩි 15ක් විතර යනවා. ඉවර වුණාම:
- අප්පච්චි **"Send to the kids"** ඔබපු ගමන් පෙට්ටිය ළමයින්ගේ tab එකේ **තනියම** පේනවා.
- ළමයින්ගේ ඇඳීම්, ෆොටෝ, voice notes, video **අප්පච්චිගේ page එකේම** පේනවා. ❤️ 😂 👏 react කරන්නත් පුළුවන්.
- තරු cloud එකේ save වෙන නිසා, tab එක clear කළත් ඒවා නැති වෙන්නේ නෑ.

> `js/config.js` හිස්ව තිබ්බොත් app එක කලින් වගේම **WhatsApp link** විදිහට වැඩ කරනවා. ඒ නිසා setup එක ඉවර කරනකල් කිසි දෙයක් කැඩෙන්නේ නෑ.

---

## 1. Supabase project එකක් හදන්න
1. [supabase.com](https://supabase.com) එකට ගිහින් **Start your project** ඔබන්න. GitHub account එකෙන් sign in වෙන්න පුළුවන්.
2. **New project** ඔබන්න:
   - **Name:** `appachchis-box`
   - **Database Password:** ශක්තිමත් password එකක් දාලා **කොහේ හරි ලියාගන්න**.
   - **Region:** ළමයි ඉන්න රටට ළඟම එක තෝරන්න (උදා: *Middle East* / *Mumbai*).
   - **Plan:** Free
3. **Create new project** ඔබලා විනාඩි 1–2ක් ඉන්න.

## 2. Accounts දෙක හදන්න
**Authentication → Users → Add user → Create new user**
- **Account 1, අප්පච්චිට:** අප්පච්චිගේ email එක + password එකක්
- **Account 2, ළමයින්ගේ tab එකට:** වෙන email එකක් (උදා: අම්මාගේ email එක) + password එකක්
- දෙකටම **"Auto Confirm User"** ✅ tick කරන්න.

ඊට පස්සේ **නොදන්න අයට account හදන්න බැරි වෙන්න:**
**Authentication → Sign In / Providers** (නැත්නම් *Settings*) එකට ගිහින් **"Allow new users to sign up"** එක **off** කරන්න. ⚠️

## 3. Database එක හදන්න (SQL)
1. Zip එකේ තියෙන `supabase/setup.sql` file එක notepad එකකින් open කරන්න.
2. File එකේ **අන්තිමට** `<<< CHANGE ME` කියලා තියෙන පේළි දෙකේ email දෙක වෙනස් කරන්න:
   - `appachchi@example.com` වෙනුවට **අප්පච්චිගේ email එක**
   - `kids@example.com` වෙනුවට **ළමයින්ගේ tab එකේ email එක**
3. Supabase එකේ **SQL Editor → New query** ඔබලා, file එකේ තියෙන ඔක්කොම paste කරලා **Run** ඔබන්න.
4. පහළින් **පේළි 2ක්** පේන්න ඕනේ: එකක් `appachchi`, එකක් `kids`. පේළි 2ක් පේන්නේ නැත්නම් email දෙක හරියට ලියලාද කියලා බලලා ආයෙත් Run කරන්න. (ආයෙත් Run කළාට කමක් නෑ.)

මේ SQL එකෙන් කරන්නේ:
- පෙට්ටි, replies, තරු save කරන්න **tables** හදනවා.
- ෆොටෝ / voice / video වලට **private storage** එකක් (`pettiya`) හදනවා.
- **ආරක්ෂාව (RLS):** ඔයාගේ accounts දෙකට විතරයි මොනවා හරි බලන්න පුළුවන්. ළමයින්ගේ account එකට තරු වෙනස් කරන්නවත් පෙට්ටි මකන්නවත් බෑ.
- අලුත් පෙට්ටියක් tab එකට තනියම එන්න **live updates** on කරනවා.

## 4. Keys දෙක app එකට දාන්න
1. Supabase එකේ උඩින් තියෙන **Connect** button එක ඔබන්න, නැත්නම් **Project Settings → API Keys** එකට යන්න.
2. මේ දෙක copy කරගන්න:
   - **Project URL:** `https://xxxxxxxx.supabase.co` වගේ එකක්
   - **anon / publishable key:** `eyJ...` නැත්නම් `sb_publishable_...` වලින් පටන් ගන්න දිග key එක
3. `js/config.js` file එක open කරලා මෙහෙම දාන්න:
   ```js
   window.PP_CONFIG = {
     supabaseUrl: 'https://xxxxxxxx.supabase.co',
     supabaseAnonKey: 'eyJ.....'
   };
   ```
   ⚠️ **`service_role` / `secret` key එක නම් කවදාවත් මෙතනට දාන්න එපා.** ඒක දැම්මොත් ඕනෑම කෙනෙකුට ඔක්කොම data කියවන්න පුළුවන් වෙනවා.

## 5. GitHub එකට upload කරන්න
GitHub repo එකට ගිහින් **Add file → Upload files** ඔබලා, අලුත් zip එකේ තියෙන ඔක්කොම files upload කරලා **Commit** කරන්න. (`js/config.js` එකත් එක්ක. `js/cloud.js` කියන්නේ අලුත් file එකක්.)

> Anon key එක public repo එකේ තිබ්බට කමක් නෑ. ආරක්ෂාව තියෙන්නේ Step 3 එකේ security rules වල. Login නොවුණු කෙනෙකුට කිසිම දෙයක් පේන්නේ නෑ.

## 6. Login වෙන්න
- **අප්පච්චි phone එකෙන්:** `…/appachchi.html` open කරලා **අප්පච්චිගේ account එකෙන්** login වෙන්න.
- **ළමයින්ගේ tab එකෙන්:** `…/` open කරලා **ළමයින්ගේ account එකෙන්** login වෙන්න.
- එක පාරක් login වුණාම ඊට පස්සේ ආයෙත් අහන්නේ නෑ. ✅

## 7. Test කරන්න 🎉
1. අප්පච්චි **🎁 Send to the kids** ඔබනවා.
2. ටික වෙලාවකින් tab එකේ **"A new box from Appachchi is here!"** පේනවා. කොහා කෑ ගහනවා 🐦
3. ළමයි කාඩ් කරනවා. හැම කාඩ් එකක්ම ඉවර කළාම **"📤 Sending to Appachchi…"** පේනවා.
4. අප්පච්චිගේ page එකේ **📬 From the kids** කොටසේ ඔක්කොම පේනවා. ❤️ react කරන්න!

---

## අප්පච්චිගේ page එකේ අලුත් දේවල්
- **⭐ Team stars:** දැනට තියෙන තරු ගාණ සහ ත්‍යාගයට තව කීයක් ඕනෙද කියන එක.
- **🎉 Prize given — start again:** ත්‍යාගය දුන්නම තරු 0 කරලා අලුතෙන් පටන් ගන්න.
- **📬 From the kids:** පෙට්ටියේ තත්ත්වය (📦 තවම open කරලා නෑ / 📖 open කළා / ✅ ඉවරයි), ළමයි එවපු දේවල්, සහ reactions.
- **🔁 Send again:** පරණ පෙට්ටියක්ම ආයෙත් යවන්න. ("Reset" කරන්න ඕනේ වුණොත් මේක පාවිච්චි කරන්න.)
- **🗑️ Delete:** පෙට්ටිය සහ ඒකට ළමයි එවපු ඔක්කොම මකනවා.

## 🌍 ළමයින්ගේ ලෝකය (theme) සඳහා එක වතාවක් කරන update එක
Theme එක Supabase එකේ save කරන්න `family` table එකට අලුත් column එකක් ඕනේ. කලින් setup කරපු project එකක නම් මේ එක පේළිය එක වතාවක් විතරක් Run කරන්න:

1. Supabase → **SQL Editor** → **New query**
2. මේක paste කරලා **Run** ඔබන්න:
   ```sql
   alter table public.family add column if not exists theme text check (theme ~ '^[a-z0-9-]{1,24}$');
   ```

අලුතෙන් setup කරන project එකකට මේක ඕනේ නැහැ, මොකද `supabase/setup.sql` එකේ දැනටමත් තියෙනවා.

## 👧👦 ළමයි ගාණ (1–6) සඳහා එක වතාවක් කරන update එක
දැන් අප්පච්චිට ළමයි 1 ඉඳන් 6 දක්වා දාන්න පුළුවන්. කලින් setup කරපු project එකක නම් මේක එක වතාවක් විතරක් Run කරන්න (ආයෙත් Run කළාට කමක් නැහැ):

1. Supabase → **SQL Editor** → **New query**
2. මේක paste කරලා **Run** ඔබන්න:
   ```sql
   alter table public.replies drop constraint if exists replies_slot_check;
   alter table public.replies add constraint replies_slot_check check (slot between 0 and 7);

   create or replace function public.finish_box(p_box uuid, p_earned int)
   returns int language plpgsql security definer set search_path = public as $$
   declare n int := least(greatest(coalesce(p_earned, 0), 0), 40);   -- up to 6 children, each card with a bonus
           total int;
   begin
     if public.my_role() is null then raise exception 'not a family member'; end if;
     update public.boxes set finished_at = now(), earned = n
      where id = p_box and finished_at is null;
     if found then
       update public.family set stars = stars + n, updated_at = now() where id = 1;
     end if;
     select stars into total from public.family where id = 1;
     return total;
   end $$;
   ```

මේකෙන් වෙන්නේ: ළමයි 6 දෙනෙක්ගේ, team card එකේ සහ group video එකේ replies save කරන්න ඉඩ දෙන එක, සහ එක box එකකින් පහන් 40ක් දක්වා දල්වන්න ඉඩ දෙන එක (කලින් 12යි). අලුතෙන් setup කරන project එකකට මේක ඕනේ නැහැ.

## 🔑 Family key fingerprint සඳහා එක වතාවක් කරන update එක

Photos lock කරන family key එක Supabase එකට කවදාවත් යන්නේ නෑ. Supabase එකේ save වෙන්නේ ඒකේ fingerprint එක (hash එක) විතරයි. ඒකෙන් key එක හොයාගන්න බෑ. Appachchi දෙවෙනි phone එකකින් login වුණාම, ඒ phone එක අලුත් key එකක් හදන්නේ නැතුව family key එක ඉල්ලන්නේ මේ fingerprint එක නිසා.

Supabase → **SQL Editor** → New query, ඊට පස්සේ මේ පේළිය paste කරලා **Run** කරන්න:

```sql
alter table public.family add column if not exists key_id text check (key_id ~ '^[0-9a-f]{32}$');
```

මේක run කරන්න කලින් app එකේ අලුත් version එක upload කළත් කමක් නෑ. එතකොට app එක කලින් විදිහටම වැඩ කරනවා.

## දැනගන්න ඕනේ දේවල්
- **Free plan එකේ project pause වෙනවා:** සතියක් විතර කිසි පාවිච්චියක් නැත්නම් Supabase project එක pause කරනවා. හැමදාම පාවිච්චි කරනවා නම් ප්‍රශ්නයක් නෑ. Pause වුණොත් Supabase dashboard එකට ගිහින් **Restore project** ඔබන්න.
- **Storage එක 1 GB යි:** ෆොටෝ app එකෙන්ම පොඩි කරලා තමයි upload කරන්නේ. Videos ලොකු නිසා, ගොඩක් video ආවොත් පරණ පෙට්ටි 🗑️ Delete කරන්න. එක video එකක් 50 MB ට අඩු වෙන්න ඕනේ (විනාඩියකට අඩු video).
- **ළමයින්ගේ ෆොටෝ / voice:** මේවා save වෙන්නේ ඔයාගේ Supabase project එකේ, ඔයාගේ accounts දෙකට විතරක් බලන්න පුළුවන් private storage එකක.
- **Password අමතක වුණොත්:** Supabase → **Authentication → Users** එකේ user එක ඔබලා password එක reset කරන්න.

## ප්‍රශ්න ආවොත්
| පේන දේ | කරන්න ඕනේ දේ |
|---|---|
| "This account is not in the family list yet" | Step 3 එකේ email දෙක හරිද බලලා SQL එක ආයෙත් Run කරන්න |
| "Wrong e-mail or password" | Step 2 එකේ email / password එක හරිද, "Auto Confirm" tick කළාද බලන්න |
| "Couldn't send 😕" | Internet එක check කරන්න. Supabase project එක pause වෙලාද බලන්න |
| අලුත් පෙට්ටිය tab එකේ පේන්නේ නෑ | Tab එකේ page එක refresh කරන්න |
| තාමත් WhatsApp link mode එකේ වැඩ කරනවා | `js/config.js` එකේ URL එක සහ key එක දාලා upload කළාද බලන්න |

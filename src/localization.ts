/**
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppLanguage, GuidanceStep } from "./types";

export const GUIDANCE_STEPS: GuidanceStep[] = [
  { id: 1, titleKey: "step_1", descKey: "step_1_desc" },
  { id: 2, titleKey: "step_2", descKey: "step_2_desc" },
  { id: 3, titleKey: "step_3", descKey: "step_3_desc" },
  { id: 4, titleKey: "step_4", descKey: "step_4_desc" },
  { id: 5, titleKey: "step_5", descKey: "step_5_desc" },
];

export const EXAM_QUESTION_KEYS: string[] = [
  "exam_1",
  "exam_2",
  "exam_3",
  "exam_4",
  "exam_5",
  "exam_6",
  "exam_7",
  "exam_8",
  "exam_9",
  "exam_10",
];

const STRINGS: Record<AppLanguage, Record<string, string>> = {
  en: {
    app_name: "Spiritual Tracker",
    home: "Home",
    guidance: "Guidance",
    history: "History",
    squad: "Squad",
    squad_title: "Saints vs. Sinners",
    squad_subtitle: "Live confession & church status for your 5-person crew",
    room_code: "Group Room Code",
    join_room: "Join / Save",
    your_name: "Your Name",
    my_church_status: "My Live Church Status",
    status_idle: "Chilling",
    status_heading: "Heading to Church",
    status_confessing: "In Confessional",
    pray_btn: "Pray",
    holy_water_btn: "Holy Water",
    prayers_label: "Prayers",
    holy_water_label: "Holy Water",
    privacy_note:
      "Your Examination of Conscience checklist stays 100% private on your phone. Only your nickname, status, and last confession date are shared with your room.",
    demo_mode_title: "Demo Mode (Local Only)",
    demo_mode_desc:
      "Add your free Firebase config in GitHub Secrets / .env to sync live across all 5 friends' phones. Currently showing local preview data.",
    live_sync_badge: "Live Firebase Sync",
    funny_fresh_saint: "Fresh Out the Booth ✨",
    funny_saint: "Certified Saint 😇",
    funny_drifting: "Temptation's Target 👀",
    funny_devil: "Needs Holy Water ASAP 🔥",
    auth_signup: "Sign Up",
    auth_login: "Log In",
    auth_welcome: "Join your 5-friend confession squad",
    auth_email: "Email",
    auth_password: "Password",
    auth_pick_avatar: "Pick Your Avatar",
    auth_have_account: "Already have an account? Log In",
    auth_no_account: "New here? Create an account",
    auth_signout: "Sign Out",
    auth_demo_continue: "Continue in Demo Mode",
    language_toggle: "മലയാളം",
    last_confession: "Last Confession Date",
    days_elapsed: "Days elapsed",
    never_confessed: "No confession recorded yet",
    record_confession: "Record Confession",
    confessed_today: "I Confessed Today",
    record_custom_date: "Record Custom Date",
    delete_confession: "Delete Confession",
    confirm_delete: "Are you sure you want to delete this record?",
    cancel: "Cancel",
    delete: "Delete",
    select_date: "Select Date",
    ok: "OK",
    gods_child_title: "God's Child",
    gods_child_desc: "You are pure and walk in the Light of Grace. Keep it up!",
    drifting_title: "Drifting to the Dark Side",
    drifting_desc:
      "It has been over two weeks since your last confession. The shadows are creeping in. Consider going to confession soon.",
    devils_child_title: "Devil's Child",
    devils_child_desc:
      "Warning: More than a month has passed! You are drifting deeply into the darkness. Go to confession immediately to restore your grace!",
    guidance_title: "How to make a good confession",
    step_1: "1. Examination of Conscience",
    step_1_desc: "Recall your sins by checking yourself against the Commandments.",
    step_2: "2. Contrition (Sorrow)",
    step_2_desc: "Be sincerely sorry for your sins because they offend God who is all-good.",
    step_3: "3. Firm Purpose of Amendment",
    step_3_desc: "Resolve firmly to try your best not to commit these sins again.",
    step_4: "4. Confession (Oral)",
    step_4_desc: "Tell your sins to the priest honestly without hiding anything.",
    step_5: "5. Penance",
    step_5_desc: "Do the penance (prayers/good deeds) assigned by the priest.",
    act_of_contrition: "Act of Contrition",
    contrition_prayer:
      "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, Who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen.",
    exam_conscience_title: "Examination of Conscience Checklist",
    show_checklist: "Show Checklist",
    hide_checklist: "Hide Checklist",
    show_prayer: "Show Prayer",
    hide_prayer: "Hide Prayer",
    exam_1: "Have I doubted or denied God's existence or teachings?",
    exam_2: "Have I used God's name in vain or cursed?",
    exam_3: "Have I missed Mass on Sundays or Holy Days of Obligation?",
    exam_4: "Have I shown disrespect to my parents or superiors?",
    exam_5: "Have I harbored anger, hatred, or wished harm on others?",
    exam_6: "Have I engaged in impure thoughts, words, or actions?",
    exam_7: "Have I stolen, cheated, or damaged others' property?",
    exam_8: "Have I lied, gossiped, or ruined someone's reputation?",
    exam_9: "Have I harbored jealousy or envy of others?",
    exam_10: "Have I been greedy, selfish, or prideful?",
  },
  ml: {
    app_name: "കുമ്പസാര സഹായി",
    home: "ഹോം",
    guidance: "ഒരുക്കം",
    history: "ചരിത്രം",
    squad: "കൂട്ടായ്മ",
    squad_title: "വിശുദ്ധരും പാപികളും",
    squad_subtitle: "നിങ്ങളുടെ 5 സുഹൃത്തുക്കളുടെ ലൈവ് കുമ്പസാര വിവരങ്ങൾ",
    room_code: "ഗ്രൂപ്പ് റൂം കോഡ്",
    join_room: "സേവ് ചെയ്യുക",
    your_name: "നിങ്ങളുടെ പേര്",
    my_church_status: "എന്റെ ഇപ്പോഴത്തെ അവസ്ഥ",
    status_idle: "വീട്ടിൽ",
    status_heading: "പള്ളിയിലേക്ക് പോകുന്നു",
    status_confessing: "കുമ്പസാരക്കൂട്ടിൽ",
    pray_btn: "പ്രാർത്ഥിക്കാം",
    holy_water_btn: "വിശുദ്ധജലം",
    prayers_label: "പ്രാർത്ഥനകൾ",
    holy_water_label: "വിശുദ്ധജലം",
    privacy_note:
      "നിങ്ങളുടെ ആത്മശോധന ചോദ്യങ്ങളും മറ്റ് വിവരങ്ങളും നിങ്ങളുടെ ഫോണിൽ മാത്രം സുരക്ഷിതമായിരിക്കും. പേരും കുമ്പസാര തീയതിയും മാത്രമേ ഗ്രൂപ്പിൽ കാണിക്കൂ.",
    demo_mode_title: "ഡെമോ മോഡ് (ലോക്കൽ മാത്രം)",
    demo_mode_desc:
      "5 സുഹൃത്തുക്കളുടെ ഫോണുകളിലും ലൈവ് ആയി കാണാൻ സൗജന്യ Firebase കോൺഫിഗറേഷൻ ചേർക്കുക.",
    live_sync_badge: "ലൈവ് സിങ്ക് ഓൺ",
    funny_fresh_saint: "പുതുപുത്തൻ വിശുദ്ധൻ ✨",
    funny_saint: "അംഗീകൃത വിശുദ്ധൻ 😇",
    funny_drifting: "പ്രലോഭനത്തിന്റെ വക്കിൽ 👀",
    funny_devil: "വിശുദ്ധജലം ഉടൻ വേണം 🔥",
    auth_signup: "സൈൻ അപ്പ് (Sign Up)",
    auth_login: "ലോഗിൻ (Log In)",
    auth_welcome: "നിങ്ങളുടെ 5 സുഹൃത്തുക്കളുടെ കൂട്ടായ്മയിൽ ചേരൂ",
    auth_email: "ഇമെയിൽ (Email)",
    auth_password: "പാസ്‌വേഡ് (Password)",
    auth_pick_avatar: "അവതാർ തിരഞ്ഞെടുക്കുക",
    auth_have_account: "അക്കൗണ്ട് ഉണ്ടോ? ലോഗിൻ ചെയ്യുക",
    auth_no_account: "പുതിയതാണോ? അക്കൗണ്ട് നിർമ്മിക്കുക",
    auth_signout: "സൈൻ ഔട്ട്",
    auth_demo_continue: "ഡെമോ മോഡിൽ തുടരുക",
    language_toggle: "English",
    last_confession: "അവസാന കുമ്പസാര തീയതി",
    days_elapsed: "കഴിഞ്ഞുപോയ ദിവസങ്ങൾ",
    never_confessed: "കുമ്പസാരം ഇതുവരെ രേഖപ്പെടുത്തിയിട്ടില്ല",
    record_confession: "കുമ്പസാരം രേഖപ്പെടുത്തുക",
    confessed_today: "ഇന്ന് കുമ്പസരിച്ചു",
    record_custom_date: "മറ്റൊരു തീയതി രേഖപ്പെടുത്തുക",
    delete_confession: "രേഖ ഇല്ലാതാക്കുക",
    confirm_delete: "ഈ കുമ്പസാര രേഖ ഒഴിവാക്കണോ?",
    cancel: "റദ്ദാക്കുക",
    delete: "ഇല്ലാതാക്കുക",
    select_date: "തീയതി തിരഞ്ഞെടുക്കുക",
    ok: "ശരി",
    gods_child_title: "ദൈവത്തിന്റെ പൈതൽ",
    gods_child_desc:
      "നിങ്ങൾ വിശുദ്ധിയിലും ദൈവകൃപയിലുമാണ് ജീവിക്കുന്നത്. ഇതേ വഴിയിൽ മുന്നോട്ട് പോവുക!",
    drifting_title: "ഇരുളിലേക്ക് നീങ്ങുന്നു",
    drifting_desc:
      "നിങ്ങളുടെ അവസാന കുമ്പസാരം കഴിഞ്ഞിട്ട് രണ്ട് ആഴ്ചയിലധികമായി. പാപത്തിന്റെ നിഴലുകൾ നിങ്ങളെ മൂടുന്നു. ഉടൻ തന്നെ കുമ്പസരിക്കാൻ ശ്രമിക്കുക.",
    devils_child_title: "സാത്താന്റെ പൈതൽ",
    devils_child_desc:
      "മുന്നറിയിപ്പ്: ഒരു മാസത്തിലധികമായി നിങ്ങൾ കുമ്പസാരം നടത്തിയിട്ടില്ല! നിങ്ങൾ കടുത്ത അന്ധകാരത്തിലാണ്. ദൈവകൃപയിലേക്ക് മടങ്ങിവരാൻ ഉടൻ കുമ്പസരിക്കുക!",
    guidance_title: "നല്ലൊരു കുമ്പസാരത്തിനായുള്ള അഞ്ച് ഘട്ടങ്ങൾ",
    step_1: "1. ആത്മശോധന",
    step_1_desc: "ദൈവകല്പനകളുടെ വെളിച്ചത്തിൽ സ്വന്തം പാപങ്ങളെ ഓർത്തെടുക്കുക.",
    step_2: "2. മനസ്താപം",
    step_2_desc: "നല്ലവനായ ദൈവത്തെ വേദനിപ്പിച്ചതിൽ പൂർണ്ണഹൃദയത്തോടെ ദുഃഖിക്കുക.",
    step_3: "3. പാപം ഉപേക്ഷിക്കാനുള്ള പ്രതിജ്ഞ",
    step_3_desc:
      "ഇനിമേൽ പാപം ചെയ്യുകയില്ലെന്നും പാപ സാഹചര്യങ്ങൾ ഒഴിവാക്കുമെന്നും ഉറച്ചു തീരുമാനിക്കുക.",
    step_4: "4. പാപസങ്കീർത്തനം (ഏറ്റുപറച്ചിൽ)",
    step_4_desc: "വൈദികനോട് പാപങ്ങൾ ഒന്നും ഒളിച്ചുവെക്കാതെ ഏറ്റുപറയുക.",
    step_5: "5. പ്രായശ്ചിത്തം",
    step_5_desc:
      "വൈദികൻ നിർദ്ദേശിക്കുന്ന പ്രായശ്ചിത്തവും (പ്രാർത്ഥനയോ നല്ല പ്രവൃത്തികളോ) പരിഹാരവും ചെയ്യുക.",
    act_of_contrition: "മനസ്താപ പ്രാർത്ഥന",
    contrition_prayer:
      "എന്റെ ദൈവമേ, ഏറ്റവും നന്മസ്വരൂപനും സ്നേഹിക്കപ്പെടുവാൻ യോഗ്യനുമായ അങ്ങേക്കെതിരായി പാപം ചെയ്തുപോയതിനാൽ ഞാൻ പൂർണ്ണഹൃദയത്തോടെ മനസ്തപിക്കുകയും അവയെ വെറുക്കുകയും ചെയ്യുന്നു. അങ്ങയുടെ സഹായത്താൽ മേലിൽ പാപം ചെയ്യുകയില്ലെന്നും പാപസാഹചര്യങ്ങൾ ഒഴിവാക്കുമെന്നും ഞാൻ ഉറപ്പായി പ്രതിജ്ഞ ചെയ്യുന്നു. ആമേൻ.",
    exam_conscience_title: "ആത്മശോധനയ്ക്കുള്ള ചോദ്യങ്ങൾ",
    show_checklist: "ചോദ്യങ്ങൾ കാണുക",
    hide_checklist: "ചോദ്യങ്ങൾ മറയ്ക്കുക",
    show_prayer: "പ്രാർത്ഥന കാണുക",
    hide_prayer: "പ്രാർത്ഥന മറയ്ക്കുക",
    exam_1:
      "ദൈവത്തിന്റെ അസ്തിത്വത്തെയോ സഭാപഠനങ്ങളെയോ ഞാൻ സംശയിക്കുകയോ തള്ളിക്കളയുകയോ ചെയ്തിട്ടുണ്ടോ?",
    exam_2: "ദൈവനാമം അനാവശ്യമായി ഉപയോഗിക്കുകയോ ശപിക്കുകയോ ചെയ്തിട്ടുണ്ടോ?",
    exam_3: "ഞായറാഴ്ചകളിലും കടമപ്പട്ട തിരുനാളുകളിലും വിശുദ്ധ കുർബാന മുടക്കിയിട്ടുണ്ടോ?",
    exam_4: "മാതാപിതാക്കളോടും മുതിർന്നവരോടും അനുസരണക്കേടോ അനാദരവോ കാണിച്ചിട്ടുണ്ടോ?",
    exam_5: "മറ്റുള്ളവരോട് ദേഷ്യമോ വെറുപ്പോ പുലർത്തുകയോ ദ്രോഹിക്കാൻ ആഗ്രഹിക്കുകയോ ചെയ്തിട്ടുണ്ടോ?",
    exam_6: "അശുദ്ധമായ വിചാരങ്ങളോ വാക്കുകളോ പ്രവൃത്തികളോ ചെയ്തിട്ടുണ്ടോ?",
    exam_7: "മറ്റുള്ളവരുടെ വസ്തുക്കൾ മോഷ്ടിക്കുകയോ ചതിക്കുകയോ നശിപ്പിക്കുകയോ ചെയ്തിട്ടുണ്ടോ?",
    exam_8:
      "കളവ് പറയുകയോ പരദൂഷണം പറയുകയോ മറ്റുള്ളവരുടെ മാനത്തിന് ഹാനി വരുത്തുകയോ ചെയ്തിട്ടുണ്ടോ?",
    exam_9: "മറ്റുള്ളവരുടെ നന്മകളിൽ അസൂയപ്പെടുകയോ വൈരാഗ്യം വെക്കുകയോ ചെയ്തിട്ടുണ്ടോ?",
    exam_10: "അതിരുകവിഞ്ഞ ലോഭമോ സ്വാർത്ഥതയോ അഹങ്കാരമോ കാണിച്ചിട്ടുണ്ടോ?",
  },
};

export function t(key: string, lang: AppLanguage): string {
  return STRINGS[lang][key] ?? key;
}

export function formatRelativeDays(days: number, lang: AppLanguage): string {
  if (days === 0) return lang === "en" ? "Today" : "ഇന്ന്";
  if (days === 1) return lang === "en" ? "Yesterday" : "ഇന്നലെ";
  return lang === "en" ? `${days} days ago` : `${days} ദിവസങ്ങൾക്ക് മുൻപ്`;
}

export function formatDaysElapsed(days: number, lang: AppLanguage): string {
  if (days === 1) return lang === "en" ? "1 day" : "1 ദിവസം";
  return lang === "en" ? `${days} days` : `${days} ദിവസങ്ങൾ`;
}

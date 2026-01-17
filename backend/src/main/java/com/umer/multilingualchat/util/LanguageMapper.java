package com.umer.multilingualchat.util;

public class LanguageMapper {

    public static String getIsoCode(String simpleCode) {
        if (simpleCode == null) return "tam_Taml";

        switch (simpleCode.toLowerCase()) {
            case "ta": return "tam_Taml"; // Tamil
            case "hi": return "hin_Deva"; // Hindi
            case "ml": return "mal_Mlym"; // Malayalam
            case "te": return "tel_Telu"; // Telugu
            case "kn": return "kan_Knda"; // Kannada
            case "bn": return "ben_Beng"; // Bengali
            case "gu": return "guj_Gujr"; // Gujarati
            case "mr": return "mar_Deva"; // Marathi
            case "pa": return "pan_Guru"; // Punjabi
            case "ur": return "urd_Arab"; // Urdu
            case "en": return "eng_Latn"; // English (if needed)
            default: return "tam_Taml";   // Default fallback
        }
    }
}
package com.umer.multilingualchat.controller;

import com.umer.multilingualchat.DTO.TranslationRequest;
import com.umer.multilingualchat.util.LanguageMapper;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173") // Allow React to access
public class TranslationController {

    // 1. Point to your LOCAL Python Server (Running on Port 5000)
    private static final String PYTHON_SERVICE_URL = "http://localhost:5000/translate";

    @PostMapping("/translate")
    public Map<String, String> translate(@RequestBody TranslationRequest request) {

        String text = request.getText();
        String targetLang = request.getTargetLang(); // React sends "ta", "hi", "ml"

        // Efficiency Check: If empty or English, return original immediately
        if (text == null || text.trim().isEmpty() || "en".equals(targetLang)) {
            return Collections.singletonMap("translatedText", text);
        }

        try {
            RestTemplate restTemplate = new RestTemplate();

            // 2. Prepare Data for Python
            // We must match the JSON Python expects: { "text": "...", "target_lang": "tam_Taml" }
            Map<String, String> pythonBody = new HashMap<>();
            pythonBody.put("text", text);
//            pythonBody.put("target_lang", getIsoCode(targetLang));
            pythonBody.put("target_lang", LanguageMapper.getIsoCode(targetLang));

            // 3. Send Request to Python (Java -> Localhost:5000)
            // We use POST because we are sending data in the body
            Map<String, Object> response = restTemplate.postForObject(PYTHON_SERVICE_URL, pythonBody, Map.class);

            // 4. Return result to React
            if (response != null && response.containsKey("translatedText")) {
                return Collections.singletonMap("translatedText", (String) response.get("translatedText"));
            }

        } catch (Exception e) {
            System.err.println("❌ Python Server Error: " + e.getMessage());
            System.err.println("   (Make sure 'python app.py' is running!)");
        }

        // Fallback: If AI fails, return original text so app doesn't crash
        return Collections.singletonMap("translatedText", text);
    }

    // Helper: Maps simple codes (from UI) to AI4Bharat codes
    private String getIsoCode(String simpleCode) {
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
            default: return "tam_Taml";   // Default
        }
    }
}
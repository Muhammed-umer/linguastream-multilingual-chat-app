package com.umer.multilingualchat.DTO;

public class TranslationRequest {
    private String text;
    private String targetLang;

    // Getters and Setters
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }

    public String getTargetLang() { return targetLang; }
    public void setTargetLang(String targetLang) { this.targetLang = targetLang; }
}

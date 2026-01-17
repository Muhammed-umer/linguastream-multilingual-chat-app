from flask import Flask, request, jsonify
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer
from IndicTransToolkit import IndicProcessor
import torch

import os
from dotenv import load_dotenv

# Load variables from .env file
load_dotenv()

# Get the token safely
hf_token = os.getenv("HF_TOKEN")

# Add a check to ensure it loaded (Good Practice)
if not hf_token:
    raise ValueError("No HF_TOKEN found in environment variables!")

app = Flask(__name__)

MODEL_NAME = "ai4bharat/indictrans2-en-indic-1B"
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"


print("----------------------------------------------------------------")
print(f"⏳ LOADING AI4BHARAT MODEL (Toolkit + Stable Mode)")
print("----------------------------------------------------------------")


try:
    # 1. Load Tokenizer
    tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME, trust_remote_code=True, token=hf_token)

    # 2. Load Model
    model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME, trust_remote_code=True, token=hf_token)
    model = model.to(DEVICE)

    # 3. Load Toolkit
    ip = IndicProcessor(inference=True)

    print("✅ MODEL LOADED! Server is starting...")

except Exception as e:
    print(f"❌ CRITICAL ERROR: {e}")
    exit(1)

@app.route('/translate', methods=['POST'])
def translate():
    try:
        data = request.json
        text = data.get('text')
        target_lang_code = data.get('target_lang') # e.g. 'tam_Taml'

        if not text or not target_lang_code:
            return jsonify({'error': 'Missing text or target_lang'}), 400

        print(f"📥 Received: '{text}' -> {target_lang_code}")

        # --- TOOLKIT PROCESSING ---
        # 1. Preprocess (Adds correct tags automatically)
        batch = ip.preprocess_batch(
            [text], 
            src_lang="eng_Latn", 
            tgt_lang=target_lang_code
        )
        
        # 2. Tokenize
        inputs = tokenizer(
            batch, 
            return_tensors="pt", 
            padding=True,
            truncation=True
        ).to(DEVICE)

        # 3. Generate
        with torch.no_grad():
            generated_tokens = model.generate(
                **inputs,
                use_cache=False,  # 🔴 CRITICAL FIX: Must be False to prevent crash
                min_length=0,
                max_length=256,
                num_beams=5,
                num_return_sequences=1
            )

        # 4. Decode
        decoded_tokens = tokenizer.batch_decode(generated_tokens, skip_special_tokens=True)[0]

        # 5. Postprocess (Converts Universal Script -> Tamil Script)
        final_result = ip.postprocess_batch([decoded_tokens], lang=target_lang_code)[0]
        
        print(f"📤 Output: {final_result}")
        return jsonify({'translatedText': final_result})

    except Exception as e:
        print(f"❌ Error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
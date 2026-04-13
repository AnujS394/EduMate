from flask import Flask, render_template, request, jsonify
import openai
import os

app = Flask(__name__)

# 🔑 Set your OpenAI API key here (or use environment variable)
openai.api_key = "sk-XXXX_YOUR_API_KEY_HERE"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_message = data.get('message', '')

    try:
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are EduMate, a friendly AI learning assistant. Give short, helpful answers about learning, studying, or career advice."},
                {"role": "user", "content": user_message}
            ]
        )

        reply = response.choices[0].message.content.strip()
        return jsonify({'reply': reply})

    except Exception as e:
        print(e)
        return jsonify({'reply': "⚠️ Sorry, I couldn't connect to the AI. Please try again."})

if __name__ == '__main__':
    app.run(debug=True)

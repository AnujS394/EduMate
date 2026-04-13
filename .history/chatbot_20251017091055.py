<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>EduMate | AI Learning Assistant</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
  <div class="w-full max-w-4xl shadow-2xl rounded-2xl bg-white overflow-hidden border border-gray-200">
    <!-- Header -->
    <div class="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
      <h1 class="text-3xl font-semibold flex items-center gap-3">
        🤖 AI Learning Assistant
      </h1>
      <p class="text-white/90 text-sm">Ask about learning, studying, or career advice</p>
    </div>

    <!-- Chat Area -->
    <div id="chat-box" class="h-[500px] overflow-y-auto p-6 space-y-4 bg-white"></div>

    <!-- Input Area -->
    <form id="chat-form" class="p-4 bg-gray-50 border-t flex gap-2 items-center">
      <input id="chat-input" type="text" placeholder="Type your question or use voice input..."
        class="flex-1 border rounded-xl px-4 py-3 text-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
      />
      <button type="button" id="voice-btn" class="border rounded-xl p-3 hover:bg-gray-100 transition">
        🎤
      </button>
      <button type="submit"
        class="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 rounded-xl hover:opacity-90 transition">
        ➤
      </button>
    </form>
  </div>

  <script>
    // Replace this with your actual OpenAI API key
    const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY_HERE";

    const chatBox = document.getElementById('chat-box');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const voiceBtn = document.getElementById('voice-btn');

    let isListening = false;
    let recognition;

    // Initialize Speech Recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        chatInput.value = transcript;
        isListening = false;
        voiceBtn.textContent = '🎤';
      };

      recognition.onend = () => {
        isListening = false;
        voiceBtn.textContent = '🎤';
      };
    } else {
      voiceBtn.disabled = true;
      voiceBtn.title = "Speech recognition not supported";
    }

    // Toggle voice input
    voiceBtn.addEventListener('click', () => {
      if (!recognition) return alert('Speech recognition not supported in this browser.');

      if (isListening) {
        recognition.stop();
        voiceBtn.textContent = '🎤';
        isListening = false;
      } else {
        recognition.start();
        voiceBtn.textContent = '🛑';
        isListening = true;
      }
    });

    // Speak text aloud
    function speakText(text) {
      if ('speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(text);
        utter.pitch = 1;
        utter.rate = 1;
        speechSynthesis.speak(utter);
      }
    }

    // Add message bubble
    function addMessage(role, content) {
      const div = document.createElement('div');
      div.className = `flex gap-3 ${role === 'user' ? 'justify-end' : 'justify-start'}`;

      const bubble = document.createElement('div');
      bubble.className = `max-w-[70%] p-4 rounded-2xl text-sm ${
        role === 'user'
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
          : 'bg-gray-100 text-gray-800'
      }`;

      bubble.textContent = content;
      div.appendChild(bubble);
      chatBox.appendChild(div);

      chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Get response from OpenAI
    async function getAIResponse(prompt) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content:
                "You are EduMate, a helpful and friendly AI learning assistant. Answer concisely about learning, studying, or career advice.",
            },
            { role: "user", content: prompt },
          ],
        }),
      });

      if (!res.ok) {
        throw new Error("Error connecting to OpenAI API");
      }

      const data = await res.json();
      return data.choices[0].message.content.trim();
    }

    // Handle user message submit
    chatForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const message = chatInput.value.trim();
      if (!message) return;

      addMessage('user', message);
      chatInput.value = '';

      // Typing animation
      const typingDiv = document.createElement('div');
      typingDiv.className = "flex gap-3 justify-start";
      typingDiv.innerHTML = `
        <div class="max-w-[70%] bg-gray-100 text-gray-700 p-4 rounded-2xl flex items-center gap-2">
          <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
          <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
          <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
        </div>
      `;
      chatBox.appendChild(typingDiv);
      chatBox.scrollTop = chatBox.scrollHeight;

      try {
        const aiResponse = await getAIResponse(message);
        typingDiv.remove();
        addMessage('assistant', aiResponse);
        speakText(aiResponse);
      } catch (err) {
        typingDiv.remove();
        addMessage('assistant', "⚠️ There was an issue connecting to the AI. Please try again later.");
        console.error(err);
      }
    });

    // Initial greeting
    addMessage('assistant', "Hi! I'm your AI learning assistant. How can I help you today?");
  </script>
</body>
</html>



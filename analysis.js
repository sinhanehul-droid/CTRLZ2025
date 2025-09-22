document.addEventListener("DOMContentLoaded", () => {
    // --- AUTHENTICATION GUARD ---
    if (sessionStorage.getItem("isLoggedIn") !== "true") {
        window.location.replace("login.html");
        return; // Stop further script execution
    }

    // --- DOM ELEMENT SELECTORS ---
    const chatLog = document.getElementById("chat-log");
    const chatInput = document.getElementById("chat-input");
    const sendBtn = document.getElementById("send-btn");
    const attachBtn = document.getElementById("attach-btn");
    const imageUploadInput = document.getElementById("image-upload-input");
    const logoutBtn = document.getElementById("logout-btn");

    lucide.createIcons();

    // --- LOGOUT LOGIC ---
    logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem("isLoggedIn");
        window.location.replace("index.html");
    });

    // --- CHAT FUNCTIONS ---

    const addMessage = (sender, content) => {
        const messageWrapper = document.createElement("div");
        messageWrapper.className = `flex gap-2 items-end ${sender === 'user' ? 'justify-end' : 'justify-start'}`;
        const messageBubble = document.createElement("div");
        messageBubble.className = `chat-bubble max-w-md p-3 rounded-xl ${sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`;
        messageBubble.innerHTML = content;
        messageWrapper.appendChild(messageBubble);
        chatLog.appendChild(messageWrapper);
        chatLog.scrollTop = chatLog.scrollHeight;
    };

    const formatBotResponse = ({ condition, about, diet, lifestyle, supplements, recommendDoctor }) => {
        let doctorHtml = recommendDoctor
            ? `<div><h5 class="font-semibold text-sm">Doctor Recommendation</h5><p class="text-sm">Based on this assessment, a consultation is recommended. You can find a certified professional here:</p><a href="doctors.html" class="inline-block mt-2 text-sm bg-primary text-primary-foreground font-semibold px-3 py-1 rounded-md hover:opacity-90">Find a Doctor</a></div>`
            : '';
        return `<div class="space-y-3 text-foreground"><h4 class="font-bold">Preliminary Assessment: ${condition}</h4><div class="text-xs p-2 bg-yellow-200/50 dark:bg-yellow-500/10 rounded-md text-yellow-800 dark:text-yellow-300"><strong>Disclaimer:</strong> This is an AI-generated suggestion, not a medical diagnosis. Always consult a professional.</div><div><h5 class="font-semibold text-sm">About this Condition</h5><p class="text-sm">${about}</p></div><div><h5 class="font-semibold text-sm">Dietary Suggestions</h5><ul class="list-disc pl-5 text-sm">${diet.map(item => `<li>${item}</li>`).join('')}</ul></div><div><h5 class="font-semibold text-sm">Lifestyle Suggestions</h5><ul class="list-disc pl-5 text-sm">${lifestyle.map(item => `<li>${item}</li>`).join('')}</ul></div><div><h5 class="font-semibold text-sm">Supplementary Suggestions</h5><ul class="list-disc pl-5 text-sm">${supplements.map(item => `<li>${item}</li>`).join('')}</ul></div>${doctorHtml}</div>`;
    };

    // --- API INTEGRATION ---
    const getAnalysisFromAPI = async (payload, isImage = false) => {
        addMessage("bot", `<span class="italic text-muted-foreground">Analyzing...</span>`);
        const latestBotMessage = chatLog.querySelector(".justify-start:last-child .bg-secondary");

        // TODO: Step 1 - Add your API Key and URL here
        const apiKey = "AIzaSyC1J_YhTlslNyvBGiSVzovk5BF1gVG0nEQ";
        const apiUrl = "https://your-api-endpoint.com/analyze";

        try {
            let response;
            if (isImage) {
                // For images, we send as 'multipart/form-data'
                const formData = new FormData();
                formData.append('imageFile', payload); // 'payload' is the image file itself

                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${apiKey}`
                        // Note: Don't set 'Content-Type' for FormData, the browser does it automatically.
                    },
                    body: formData
                });

            } else {
                // For text, we send as 'application/json'
                response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ prompt: payload }) // 'payload' is the text string
                });
            }

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "API request failed");
            }

            const data = await response.json();
            const formattedResponse = formatBotResponse(data);
            latestBotMessage.innerHTML = formattedResponse;

        } catch (error) {
            console.error("API Error:", error);
            latestBotMessage.innerHTML = `<p class="text-destructive font-medium">${error.message}</p>`;
        }
    };

    // --- EVENT LISTENERS ---
    const sendTextMessage = () => {
        const text = chatInput.value.trim();
        if (text) {
            addMessage("user", text);
            getAnalysisFromAPI(text, false);
            chatInput.value = "";
            chatInput.style.height = "auto";
        }
    };
    
    sendBtn.addEventListener("click", sendTextMessage);
    chatInput.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendTextMessage(); } });
    chatInput.addEventListener("input", () => { chatInput.style.height = "auto"; chatInput.style.height = (chatInput.scrollHeight) + "px"; });
    attachBtn.addEventListener("click", () => imageUploadInput.click());

    imageUploadInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            // Display the image preview in the chat
            const reader = new FileReader();
            reader.onload = (event) => {
                addMessage("user", `<img src="${event.target.result}" class="rounded-lg max-w-xs" alt="User uploaded image">`);
            };
            reader.readAsDataURL(file);

            // Send the actual file object to the API function
            getAnalysisFromAPI(file, true);
        }
        e.target.value = null;
    });
    
    const welcomeMessage = `
        Welcome to DermaMind-AI! To provide the best preliminary assessment, please provide all of the following in one message:
        <ul class="list-disc pl-5 mt-2 space-y-1">
          <li>Your primary symptoms (e.g., redness, itching, hair thinning).</li>
          <li>How long you've been experiencing these issues.</li>
        </ul>
        <p class="mt-2">Then, use the paperclip icon to upload a clear image of the affected area.</p>
    `;
    addMessage("bot", welcomeMessage);
});
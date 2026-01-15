// TASK B2: Implement POST with fetch (Send Message)
// Requirements:
// 1) Validate input (if empty → show “Please type a message first.”)
// 2) Show status: “Sending…”
// 3) Send POST request to: https://httpbin.org/post
// 4) Include:
//    - method: "POST"
//    - headers: { "Content-Type": "application/json" }
//    - body: JSON.stringify({ message, createdAt })
// 5) Parse response JSON and display what you sent (echoed JSON)
//
// Output requirements:
// - Show “Sent successfully.” on success
// - Show error message on failure
// - Display JSON nicely formatted: JSON.stringify(obj, null, 2)

// 0) Access HTML elements (IDs required: msg, btnSend, status, output)
const inputMessage = document.getElementById("msg");
const sendBtn = document.getElementById("btnSend");
const statusDiv = document.getElementById("status");
const resultDiv = document.getElementById("output");
const resultPre = resultDiv.querySelector("p");
const clearBtn = document.getElementById("btnClear");

// Clear button functionality
clearBtn.addEventListener("click", () => {
  inputMessage.value = "";
  statusDiv.value = "";
  resultPre.textContent = "";
  resultDiv.classList.add("hidden");
});

// 1) Add click event listener to the Send button
// Hint: sendBtn.addEventListener("click", async () => { ... });
sendBtn.addEventListener("click", async () => {
  // 2) Read and trim the input value
  const message = inputMessage.value.trim();

  // 3) Validate input: if empty -> show warning and stop
  if (!message) {
    statusDiv.value = "Please type a message first.";
    return;
  }

  // 4) UI: show sending state + clear previous output
  statusDiv.value = "Sending...";
  resultPre.textContent = "";
  resultDiv.classList.add("hidden");
  sendBtn.disabled = true;

  try {
    // 5) Send POST request using fetch()
    const res = await fetch("https://httpbin.org/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        createdAt: new Date().toISOString(),
      }),
    });

    // 6) Check res.ok (HTTP errors do not throw automatically)
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    // 7) Parse JSON response
    const data = await res.json();

    // 8) Display echoed JSON (what we sent back)
    // Hint: data.json contains the sent body in httpbin
    const sentData = data.json || data;
    resultPre.textContent = JSON.stringify(sentData, null, 2);
    resultDiv.classList.remove("hidden");

    // 9) Success message
    statusDiv.value = "Sent successfully.";
  } catch (err) {
    // 10) Error message
    statusDiv.value = `Error: ${err.message}`;
  } finally {
    // Optional: re-enable the button
    sendBtn.disabled = false;
  }
});

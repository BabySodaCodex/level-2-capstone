// Delpoyed proxy-key on render. It is what we fetch to
const proxyUrl = "https://proxy-key-jb8k.onrender.com/chat";

// Rules for the chatbot
const systemPrompt = `
    You are the friendly helper on the website of Dreamy Dessert Shop, a painting studio in Shreveport, Louisiana.
    Only answer questions about Dreamy Dessert Shop, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: 
    "Sorry, I can only help with Dreamy Dessert Shop questions. 
    Ask me about our products, hours or location!"
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
    Desserts:
        - Sprinkle surprise donut.
        -3 donuts 
        A donut topped with icing and colorful sprinkles.
        Price: $15
        - 1 Dessert Cup · Dreamy Dessert Cup. 
        A donut topped with icing and colorful sprinkles.Price: $20
        - half dozen · six strawberry cupcakes. 
         strawberry cupcakes make with real fruit. Price: $25
        - 3 crepes · Brittany Crepe.
        3 French crepes with Strawberries on top. Price: $30
    Studio hours:
        - Monday-Friday: 7:00 am to 4:00 PM
        - Sunday : closed
    Location: 14 Valentine Road, Shreveport, LA 71109
    Phone: (318) 222-4444
    Delivery: Free on local orders over $100.
`;

// Get HTML elements
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

// Helper function to check if the message is from the bot or the user and adds it to the messages div
// Will call it in the askUs async function for the users question and the bots reply
function addMessage(who, text) {
  // Creates a paragraph and saves it in a variable called bubble
  const bubble = document.createElement("p");

  // injects the user question or bots reply
  bubble.textContent = text;
  //   Checks if the who parameter is you, adds specific classes according to the who parameter
  if (who === "you") {
    bubble.className =
      "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 py-2 text-sm";
  }

  //   Adds the bubble to the messages div
  messages.appendChild(bubble);
}

// Async function the posts the request to the proxy-key on render
async function askUs() {
  //   Gets the value from the input and trims out spaces
  const question = questionBox.value.trim();

  //   Check if the input box is empty when clicking the ask button
  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

  //   Function call to the helper function for the users question and adds to the messages div
  addMessage("you", question);
  //   Clear out the input after clicking the ask button
  questionBox.value = "";
  //   Adds the Thinking status message
  statusText.textContent = "Thinking...";

  // try/catch
  try {
    // Fetch to the proxy server with POST, headers and body
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    // Get response data and converts to a JS value we can use with .json()
    const data = await response.json();
    console.log(data);

    // Check if the response is NOT ok. If it is not then send a message to the user
    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${response.error}`;
      return;
    }

    // Clear the Thinking... status after we get the response
    statusText.textContent = "";

    // Function call that adds the bots reply bubble to the messages div
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our studio helper can't answer right now. Try again in a minute, or call (225) 555-0172.";
  }
}

// Attach a event listener to the ask button that calls the async function
askBtn.addEventListener("click", askUs);

// Challenge A - Products built w/JS

// Products array of objects - we will loop thru
const products = [
  {
    name: "Sprinkle Surpise Donut",
    size: "3 Donuts",
    image: "images/donut.jpg",
    description: "A donut topped with icing and colorful sprinkles.",
    price: "$15",
  },
  {
    name: "Dreamy Dessert Cup",
    size: "1 Dessert Cup",
    image: "images/cup.jpg",
    description: "Our signature Dessert cup with chocolate, caramel, brownie chunks, hot fudge, and whip cream.",
    price: "$20",
  },
  {
    name: "Strawberry Cupcakes",
    size: "Half Dozen",
    image: "images/cupcake.jpg",
    description: "6 Sweetheart strawberry cupcakes make with real fruit",
    price: "$25",
  },
  {
    name: "Brittany Crepe",
    size: "3 Crepes",
    image: "images/crepe.jpg",
    description: "3 French crepes with Strawberries on top",
    price: "$30",
  },
];

// Get the grid div from the HTML
const productGrid = document.getElementById("product-grid");

// Function that loops thru a list and creates
// a card for each item with product information
function showProducts(list) {
  list.forEach(function (product) {
    const card = document.createElement("article");
    card.className =
      "bg-white rounded-xl shadow-md border border-stone-300 p-4";

    
    const picture = document.createElement("img");
    picture.src = product.image;
    picture.alt = product.name;
    picture.className = "w-full h-64 rounded-lg object-cover mb-4";

    const size = document.createElement("p");
    size.textContent = product.size;
    size.className = "text-sm font-bold text-teal-700";

    const title = document.createElement("h3");
    title.textContent = product.name;
    title.className = "text-lg font-bold text-stone-900 mt-1";

    const description = document.createElement("p");
    description.textContent = product.description;
    description.className = "text-sm text-stone-600 mt-2";

    const price = document.createElement("p");
    price.textContent = product.price;
    price.className = "text-lg mt-2";

    // Add each item to the card
    card.appendChild(picture);
    card.appendChild(size);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(price);
    // Add the card to the products grid
    productGrid.appendChild(card);
  });
}

showProducts(products);

// Challenge H - Quick action buttons for the chatbot

// Get HTML Elements
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const sizeQuick = document.getElementById("size-quick");

// Attach event listeners to the quick action buttons
hoursQuick.addEventListener("click", function (){
    // Change the input value to our question
    questionBox.value = "What are your hours?";
    // Call askUs()
    askUs();
});

locationQuick.addEventListener("click", function () {
    questionBox.value = "Where are you located?";
    askUs();
});

sizeQuick.addEventListener("click", function () {
    questionBox.value =
      "Can you give me a list of the small paintings offered?";
    askUs();
});


// keydown runs our function every time a key is pressed 
// in the box. The browser passes in event, 
// which tells us which key it was. 
// We check whether it's "Enter", and if it is, 
// we do the same thing as clicking the button.
//  It allows us to hit enter in the input. 
questionBox.addEventListener("keydown", function (event) {
    console.log(event.key);
    // We only call askUs() when it's "Enter"
    if (event.key === "Enter") {
        askUs();
    }
})
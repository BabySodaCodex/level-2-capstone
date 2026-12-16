


const themeBtn = document.getElementById("theme-btn");
const html = document.documentElement;

// Switch between light and dark mode
themeBtn.addEventListener("click", function () {

  html.classList.toggle("dark");

  if (html.classList.contains("dark")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }

});


// Deployed proxy-key on render. It is what we fetch to

const proxyUrl = "https://proxy-key-jb8k.onrender.com/chat";


// Rules for the chatbot

const systemPrompt = `
You are the friendly helper on the website of Dreamy Dessert Shop in Shreveport, Louisiana.

Only answer questions about Dreamy Dessert Shop using the facts below.

If a question is about anything else, politely say:

"Sorry, I can only help with Dreamy Dessert Shop questions. Ask me about our products, hours or location!"

Never make up products, prices, discounts or hours.
If you don't know, say so.

Answer in 1 to 3 short sentences.

Desserts:

- Sprinkle Surprise Donut
3 donuts topped with icing and colorful sprinkles.
Price: $15

- Dreamy Dessert Cup
1 dessert cup with chocolate, caramel, brownie chunks, hot fudge, and whipped cream.
Price: $20

- Strawberry Cupcakes
Half dozen strawberry cupcakes made with real fruit.
Price: $25

- Brittany Crepe
3 French crepes with strawberries on top.
Price: $30

Studio hours:
Monday-Friday: 7:00 AM to 4:00 PM.
Sunday: Closed.

Location:
14 Valentine Road, Shreveport, LA 71109.

Phone:
(318) 222-4444.

Delivery:
Free on local orders over $100.
`;


// html elements

const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");


// Helper function to check if the message is from the bot or the user and adds it to the messages div
// Will call it in the askUs async function for the users question and the bots reply

function addMessage(who, text) {

  const bubble = document.createElement("p");

  bubble.textContent = text;

  if (who === "you") {

    bubble.className =
      "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 py-2 text-sm";

  } else {

    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-100 rounded-lg px-3 py-2 text-sm transition-colors duration-300";

  }

  messages.appendChild(bubble);

}


// Async function the posts the request to the proxy-key on render

async function askUs() {
 //   Gets the value from the input and trims out spaces
  const question = questionBox.value.trim();

  // Check for an empty question
  if (question === "") {

    statusText.textContent = "Type a question first...";
    return;

  }

   //   Function call to the helper function for the users question and adds to the messages div
  addMessage("you", question);

  // Clear input after clicking the ask button
  questionBox.value = "";

  // add thinking status
  statusText.textContent = "Thinking...";



  try {

    // Send request to proxy server with POST, headers and body
    const response = await fetch(proxyUrl, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        system: systemPrompt,
        message: question,
      }),

    });

    // Get response data and converts to a JS value we can use with .json()
    const data = await response.json();

    console.log(data);

     // Check if the response is NOT ok. If it is not then send a message to the user
    if (!response.ok) {

     
      statusText.textContent =
        `Something went wrong: ${data.error || "Please try again."}`;

      return;

    }

     // Clear the Thinking... status after we get the response
    statusText.textContent = "";

    // Function call that adds the bots reply bubble to the messages div
    addMessage("bot", data.reply || "Sorry, I couldn't get an answer.");

  } catch (error) {

    statusText.textContent =
      "Our studio helper can't answer right now. Try again in a minute, or call (318) 222-4444.";

  } 

}


// Attach a event listener to the ask button that calls the async function
askBtn.addEventListener("click", askUs);




const products = [
  // Products array of objects - we will loop thru

  {
    name: "Sprinkle Surprise Donut",
    size: "3 Donuts",
    image: "images/donut.jpg",
    description: "A donut topped with icing and colorful sprinkles.",
    price: "$15",
  },

  {
    name: "Dreamy Dessert Cup",
    size: "1 Dessert Cup",
    image: "images/cup.jpg",
    description: "Our signature dessert cup with chocolate, caramel, brownie chunks, hot fudge, and whipped cream.",
    price: "$20",
  },

  {
    name: "Strawberry Cupcakes",
    size: "Half Dozen",
    image: "images/cupcake.jpg",
    description: "6 strawberry cupcakes made with real fruit.",
    price: "$25",
  },

  {
    name: "Brittany Crepe",
    size: "3 Crepes",
    image: "images/crepe.jpg",
    description: "3 French crepes with strawberries on top.",
    price: "$30",
  },

];


// Get the grid div from the HTML
const productGrid = document.getElementById("product-grid");



// Function that loops thru a list and creates
// a card for each item with product information
function showProducts(list) {

  list.forEach(function (product) {

    // Create product card
    const card = document.createElement("article");

    card.className =
      "bg-white dark:bg-stone-800 rounded-xl shadow-md border border-pink-300 dark:border-stone-700 p-4 transition-colors duration-300";

    // Product image
    const picture = document.createElement("img");

    picture.src = product.image;
    picture.alt = product.name;

    picture.className =
      "w-full h-64 rounded-lg object-cover mb-4";

    // Product size
    const size = document.createElement("p");

    size.textContent = product.size;

    size.className =
      "text-sm font-bold text-teal-700 dark:text-teal-300";

    // Product title
    const title = document.createElement("h3");

    title.textContent = product.name;

    title.className =
      "text-lg font-bold text-stone-900 dark:text-teal-300 mt-1";

    // Product description
    const description = document.createElement("p");

    description.textContent = product.description;

    description.className =
      "text-sm text-stone-600 dark:text-stone-300 mt-2";

    // Product price
    const price = document.createElement("p");

    price.textContent = product.price;

    price.className =
      "text-lg font-bold text-stone-800 dark:text-white mt-2";

    // Add elements to product card
    card.appendChild(picture);
    card.appendChild(size);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(price);

    // Add card to product grid
    productGrid.appendChild(card);

  });

}


// Display products
showProducts(products);




// Challenge H
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const sizeQuick = document.getElementById("size-quick");


// Attach event listeners to the quick action buttons
hoursQuick.addEventListener("click", function () {

  questionBox.value = "What are your hours?";

  askUs();

});



locationQuick.addEventListener("click", function () {

  questionBox.value = "Where are you located?";

  askUs();

});



sizeQuick.addEventListener("click", function () {

  questionBox.value = "What desserts do you offer?";

  askUs();

});


// keydown runs our function every time a key is pressed 
// in the box. The browser passes in event, 
// which tells us which key it was. 
// We check whether it's "Enter", and if it is, 
// we do the same thing as clicking the button.
//  It allows us to hit enter in the input. 

questionBox.addEventListener("keydown", function (event) {

  if (event.key === "Enter") {

    askUs();

  }

});

// Create an empty array to store all orders
let ordersList = [];

// Create the submit function
function submitForm(event) {
	// Prevent default form behavior
	event.preventDefault();

	// Collect the form data
	const form = document.getElementById("orderForm");
	const data = new FormData(form);

	// Create the data object
	const dataObject = Object.fromEntries(data.entries());

	// Collect ALL selected toppings
	dataObject.toppings = data.getAll("toppings");

	// Add the order to the ordersList array
	ordersList.push(dataObject);

	// Show the data object in the console
	console.log("New Order:", dataObject);

	// Show all submitted orders
	console.log("All Orders:", ordersList);

	// Reset the form
	form.reset();

	// Hide the form and show the thank-you message
	document.getElementById("orderSection").hidden = true;

	document.getElementById("thankYouSection").hidden = false;
}

// Listen for the form submission
document.getElementById("orderForm").addEventListener("submit", submitForm);

// Order Again button refreshes the page
document.getElementById("orderAgain").addEventListener("click", function () {
	location.reload();
});

const form = document.getElementById("registrationForm");
const tableBody = document.querySelector("#userTable tbody");
const errorDisplay = document.getElementById("error");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop page from refreshing

  //Get Values
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;

  //Validation
  errorDisplay.innerHTML = ""; //Clear previous errors

  if (!firstName || !lastName || !age || !gender) {
    errorDisplay.innerHTML = "Error: All fields are required!";
    return;
  }

  if (Number(age) <= 0) {
    errorDisplay.innerHTML = "Error: Age must be greater than 0!";
    return;
  }

  //Create and Append Row
  const row = tableBody.insertRow();
  row.innerHTML = `
    <td>${firstName}</td>
    <td>${lastName}</td>
    <td>${age}</td>
    <td>${gender}</td>
  `;

  //Clear Form
  form.reset();
});
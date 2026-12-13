/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function freelancerObj() {
  const nameIdx = Math.floor(Math.random() * NAMES.length);
  const OccupationIdx = Math.floor(Math.random() * OCCUPATIONS.length);
  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;
  const freelancer = {
    name: NAMES[nameIdx],
    occupation: OCCUPATIONS[OccupationIdx],
    rate: rate,
  };
  return freelancer;
}

const freelancers = [];
for (let i = 0; i < NUM_FREELANCERS; i++) {
  freelancers.push(freelancerObj());
}

function avgRate(freelancers) {
  return (
    freelancers.reduce((total, freelancer) => total + freelancer.rate, 0) /
    NUM_FREELANCERS
  );
}
const averageRate = avgRate(freelancers);

function singleFreelancer(freelancer) {
  const row = document.createElement("tr");
  row.classList.add("rate");
  row.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>${freelancer.rate}</td>
  `;
  return row;
}

function multipleFreelancers() {
  const rows = document.createElement("tbody");
  rows.classList.add("rates");
  const allRows = freelancers.map(singleFreelancer);
  rows.replaceChildren(...allRows);
  return rows;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <p>The average starting rate is $${averageRate}.</p>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Occupation</th>
          <th>Rate</th>
        </tr>
      </thead>
      <tbody id="FreelancerRows"></tbody>
    </table>
  `;
  $app.querySelector("#FreelancerRows").replaceWith(multipleFreelancers());
}
render();

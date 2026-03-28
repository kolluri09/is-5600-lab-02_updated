/* Lab 02 | Stock Portfolio Dashboard */

/**
 * Generates the user list in the sidebar
 * @param {Array} users - array of user objects
 * @param {Array} stocks - array of stock objects
 */
function generateUserList(users, stocks) {
  const userList = document.querySelector('.user-list');
  // Clear previous render
  userList.innerHTML = '';

  users.map(({ user, id }) => {
    const listItem = document.createElement('li');
    listItem.innerText = user.lastname + ', ' + user.firstname;
    listItem.setAttribute('id', id);
    userList.appendChild(listItem);
  });

  // Event delegation on the list
  userList.addEventListener('click', (event) => handleUserListClick(event, users, stocks));
}

/**
 * Handles click on a user list item
 * @param {Event} event
 * @param {Array} users
 * @param {Array} stocks
 */
function handleUserListClick(event, users, stocks) {
  const userId = event.target.id;
  if (!userId) return;

  // Truthy comparison: id is number, target.id is string
  const user = users.find(u => u.id == userId);
  if (!user) return;

  populateForm(user);
  renderPortfolio(user, stocks);
}

/**
 * Populates the user form with selected user's data
 * @param {Object} data - user object { id, user: {...} }
 */
function populateForm(data) {
  const { user, id } = data;
  document.querySelector('#userID').value = id;
  document.querySelector('#firstname').value = user.firstname;
  document.querySelector('#lastname').value = user.lastname;
  document.querySelector('#address').value = user.address;
  document.querySelector('#city').value = user.city;
  document.querySelector('#email').value = user.email;
}

/**
 * Renders the portfolio list for the selected user
 * @param {Object} user - user object
 * @param {Array} stocks - array of stock objects
 */
function renderPortfolio(user, stocks) {
  const { portfolio } = user;
  const portfolioDetails = document.querySelector('.portfolio-list');

  // Clear previous render (keep headers)
  portfolioDetails.innerHTML = '';

  // Re-add column headers
  const h1 = document.createElement('h3');
  h1.innerText = 'Symbol';
  const h2 = document.createElement('h3');
  h2.innerText = '# Shares';
  const h3 = document.createElement('h3');
  h3.innerText = 'Actions';
  portfolioDetails.appendChild(h1);
  portfolioDetails.appendChild(h2);
  portfolioDetails.appendChild(h3);

  portfolio.map(({ symbol, owned }) => {
    const symbolEl = document.createElement('p');
    const sharesEl = document.createElement('p');
    const actionEl = document.createElement('button');

    symbolEl.innerText = symbol;
    sharesEl.innerText = owned;
    actionEl.innerText = 'View';
    actionEl.setAttribute('id', symbol);

    portfolioDetails.appendChild(symbolEl);
    portfolioDetails.appendChild(sharesEl);
    portfolioDetails.appendChild(actionEl);
  });

  // Event delegation on portfolio list for View buttons
  portfolioDetails.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
      viewStock(event.target.id, stocks);
    }
  });
}

/**
 * Displays stock detail info for the given symbol
 * @param {string} symbol - stock ticker symbol
 * @param {Array} stocks - array of stock objects
 */
function viewStock(symbol, stocks) {
  const stockArea = document.querySelector('.stock-form');
  if (stockArea) {
    const stock = stocks.find(s => s.symbol == symbol);
    if (!stock) return;

    document.querySelector('#stockName').textContent = stock.name;
    document.querySelector('#stockSector').textContent = stock.sector;
    document.querySelector('#stockIndustry').textContent = stock.subIndustry;
    document.querySelector('#stockAddress').textContent = stock.address;
    document.querySelector('#logo').src = `logos/${symbol}.svg`;
  }
}

// ─── Main Entry Point ───────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const stocksData = JSON.parse(stockContent);
  const userData = JSON.parse(userContent);

  // Render the initial user list
  generateUserList(userData, stocksData);

  // ── Save Button ──────────────────────────────────────────────────────────
  const saveButton = document.querySelector('#btnSave');
  saveButton.addEventListener('click', (event) => {
    event.preventDefault();

    const id = document.querySelector('#userID').value;
    if (!id) return;

    for (let i = 0; i < userData.length; i++) {
      if (userData[i].id == id) {
        userData[i].user.firstname = document.querySelector('#firstname').value;
        userData[i].user.lastname  = document.querySelector('#lastname').value;
        userData[i].user.address   = document.querySelector('#address').value;
        userData[i].user.city      = document.querySelector('#city').value;
        userData[i].user.email     = document.querySelector('#email').value;

        generateUserList(userData, stocksData);
        break;
      }
    }
  });

  // ── Delete Button ────────────────────────────────────────────────────────
  const deleteButton = document.querySelector('#btnDelete');
  deleteButton.addEventListener('click', (event) => {
    event.preventDefault();

    const userId = document.querySelector('#userID').value;
    if (!userId) return;

    const userIndex = userData.findIndex(u => u.id == userId);
    if (userIndex === -1) return;

    // Remove user from array
    userData.splice(userIndex, 1);

    // Clear form and portfolio
    document.querySelector('#userID').value    = '';
    document.querySelector('#firstname').value = '';
    document.querySelector('#lastname').value  = '';
    document.querySelector('#address').value   = '';
    document.querySelector('#city').value      = '';
    document.querySelector('#email').value     = '';

    document.querySelector('.portfolio-list').innerHTML = '';
    document.querySelector('#stockName').textContent    = '';
    document.querySelector('#stockSector').textContent  = '';
    document.querySelector('#stockIndustry').textContent = '';
    document.querySelector('#stockAddress').textContent = '';
    document.querySelector('#logo').src = '';

    // Re-render user list
    generateUserList(userData, stocksData);
  });
});


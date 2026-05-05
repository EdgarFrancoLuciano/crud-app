let users = [];

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  users.forEach((user, index) => {
    list.innerHTML += `
      <li>
        ${user}
        <button onclick="deleteUser(${index})">X</button>
      </li>
    `;
  });
}

function addUser() {
  const name = document.getElementById("name").value;
  if (!name) return;

  users.push(name);
  render();
}

function deleteUser(index) {
  users.splice(index, 1);
  render();
}
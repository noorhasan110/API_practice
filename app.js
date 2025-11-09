/*function loadUsers() {
  fetch('https://randomuser.me/api/?results=5')
    .then(response => response.json())
    .then(data => {
      console.log("API Data:", data.results);

      // ul element ko pakdo
      const list = document.getElementById('userList');

      // Purana data hata do
      list.innerHTML = '';

      // Har user ke liye ek <li> banao aur list me add karo
      data.results.forEach(user => {
         const row = `
         <tr>
            <td>${i + 1}</td>
            <td>${user.name.first} ${user.name.last}</td>
            <td>${user.email}</td>
            <td>${user.location.country}</td>
          </tr>
          ';
        const li = document.createElement('li');
        li.textContent = `${user.name.first} ${user.name.last} — ${user.email}`;
        list.appendChild(li);
      });
    })
    .catch(error => console.error('Error:', error));
}*/

function loadUsers() {
  fetch('https://randomuser.me/api/?results=5')
    .then(response => {
      return response.json();
    })
    .then(data => {
      console.log("Raw API Data:", data.results);

      const tbody = document.querySelector('#userTable tbody');
      tbody.innerHTML = ''; 
      data.results.forEach((user, i) => {
        const row = `
          <tr>
            <td>${i + 1}</td>
            <td>${user.name.first} ${user.name.last}</td>
            <td>${user.email}</td>
            <td>${user.location.country}</td>
          </tr>
        `;
        tbody.innerHTML += row;
      });
    })
    .catch(error => {
      console.error("Error fetching users:", error);
    });
}
document.getElementById("generateBtn").addEventListener("click", fetchUser);

function fetchUser() {
    fetch("https://randomuser.me/api")
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            
            const fullName = `${user.name.first} ${user.name.last}`;
            const email = user.email;
            const city = user.location.city;
            const picture = user.picture.large;

            document.getElementById("userCard").innerHTML = `
                <img src="${picture}" alt="User Picture">
                <h2>${fullName}</h2>
                <p>Email: ${email}</p>
                <p>City: ${city}</p>
            `;
        })
        .catch(error => {
            console.error("Error fetching user:", error);
        });
}

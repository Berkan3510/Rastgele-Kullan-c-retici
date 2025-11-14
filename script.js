async function generateUser() {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();

    const user = data.results[0];

    document.getElementById("photo").src = user.picture.large;
    document.getElementById("name").innerText = `${user.name.first} ${user.name.last}`;
    document.getElementById("age").innerText = user.dob.age;
    document.getElementById("email").innerText = user.email;
    document.getElementById("country").innerText = user.location.country;
}

// Sayfa açılınca otomatik kullanıcı getirsin
generateUser();

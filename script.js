function getUsers(){
    fetch("https://randomuser.me/api/?results=3")
.then(rawdata => rawdata.json())
.then(data=>{
    data.results.forEach((user)=>{
        console.log(user);
        const card = document.createElement('div');
        card.className = 'bg-white shadow-md rounded-lg overflow-hidden max-w-sm w-full';
        card.innerHTML = `
            <div class="p-6 flex items-center">
                <img class="w-16 h-16 rounded-full object-cover" src="${user.picture.large}" alt="User avatar">
                <div class="ml-4">
                    <h3 class="text-lg font-semibold text-gray-900">${user.name.first} ${user.name.last}</h3>
                    <p class="text-sm text-gray-500">${user.email}</p>
                    <p class="mt-2 text-sm text-gray-600">${user.phone}</p>
                </div>
            </div>
            <div class="px-6 pb-6 flex items-center justify-between">
                <div class="text-sm text-gray-600">Location: ${user.location.city}, ${user.location.country}</div>
                <button class="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">Message</button>
            </div>
        `;
        document.querySelector("div .max-w-sm").appendChild(card);
    })
})

}

getUsers();



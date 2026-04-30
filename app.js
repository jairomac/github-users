

const user = 'alexgeracaotech';


async function getUser(username) {
    const response = await fetch(`https://api.github.com/users/${username}`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'aplication/vnd.github+json'
        }
    });
    const data = await response.json();
    console.log(data.name);
    console.log(data.bio);
    console.log(data.followers);
    console.log(data.following);
};

getUser(user);


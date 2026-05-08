let vault = [];

let currentPassword = "";

function unlockVault(){

    const password =
    document.getElementById(
        "masterPassword"
    ).value;

    if(password.length < 4){

        alert("Слишком короткий пароль");
        return;
    }

    document.getElementById(
        "vault"
    ).style.display = "block";
}

function generatePassword(){

    const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

    const length =
    parseInt(
        document.getElementById(
            "length"
        ).value
    );

    let password = "";

    for(let i=0;i<length;i++){

        password +=
        chars[
            Math.floor(
                Math.random() * chars.length
            )
        ];
    }

    currentPassword = password;

    document.getElementById(
        "passwordBox"
    ).innerText = password;
}

function savePassword(){

    const title =
    document.getElementById(
        "title"
    ).value;

    if(!title || !currentPassword){
        alert("Нет данных");
        return;
    }

    vault.push({
        title,
        password:currentPassword
    });

    renderVault();
}

function renderVault(){

    const list =
    document.getElementById("list");

    list.innerHTML = "";

    vault.forEach(item => {

        list.innerHTML += `
        <div class="item">
            <b>${item.title}</b>
            <br><br>
            ${item.password}
        </div>
        `;
    });
}

function downloadVault(){

    const blob =
    new Blob(
        [
            JSON.stringify(
                vault,
                null,
                2
            )
        ],
        {
            type:"application/json"
        }
    );

    const a =
    document.createElement("a");

    a.href =
    URL.createObjectURL(blob);

    a.download =
    "vault.json";

    a.click();
}
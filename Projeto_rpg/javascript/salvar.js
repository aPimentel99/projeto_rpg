document.getElementById("subForm").addEventListener("keydown", handleKeyDown)

document.getElementById("status").addEventListener("change", alteracaoNOI)

document.getElementById("subForm").addEventListener("submit", (event) => {
    event.preventDefault()
    alteracaoNOI()
})

document.getElementById("inventarioText").addEventListener("blur", alteracaoNOI)

function handleKeyDown(event) {
        if(event.key === "Enter" && event.shiftKey) {
            event.preventDefault()
            alteracaoNOI()
        }
}

function alteracaoNOI() {
    let nome = document.getElementById("nomeText").value.trim()
    let ocupacao = document.getElementById("ocupacaoText").value.trim()
    let inventario = document.getElementById("inventarioText").value.trim()
    let status = document.getElementById("status").value

    let dados = {
        nome,
        ocupacao,
        inventario,
        status
    } 

    localStorage.setItem("NOI", JSON.stringify(dados))

    console.log("dados salvos! ", dados)
}

let dadosSalvos = JSON.parse(localStorage.getItem("NOI"))

if(dadosSalvos) {
    document.getElementById("nomeText").value = dadosSalvos.nome || ""
    document.getElementById("ocupacaoText").value = dadosSalvos.ocupacao || ""
    document.getElementById("inventarioText").value = dadosSalvos.inventario || ""
    document.getElementById("status").value = dadosSalvos.status || ""
}

//-----------------------------------------------------------------------------------

let db

const request = indexedDB.open("portraitDB", 1)

request.onupgradeneeded = (e) => {
    db = e.target.result
    db.createObjectStore("images")
}

request.onsuccess = (e) => {
    db = e.target.result
    carregarImagem();
}

document.getElementById("portraitImg").addEventListener("click", () => {
    document.getElementById("portraitInput").click()
})

document.getElementById("portraitInput").addEventListener("change", (e) => {
    if (!db) return

    const file = e.target.files[0]
    if (!file) return

    const tx = db.transaction("images", "readwrite")
    const store = tx.objectStore("images")

    store.put(file, "fotinha")
    document.getElementById("portraitImg").src =
        URL.createObjectURL(file)
})


function carregarImagem() {
    if (!db) return
    const tx = db.transaction("images", "readonly")
    const store = tx.objectStore("images")

    const request = store.get("fotinha")

    request.onsuccess = () => {
        if(request.result) {
            document.getElementById("portraitImg").src = URL.createObjectURL(request.result)
        }
    }
}

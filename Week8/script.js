let options = [`planets`, `starships`, `vehicles`, `people`, `films`, `species`]; 
       
// Make object containing pairs of option names and references to its option element
let options_and_refs = {}
options.forEach(function(value) {
    const newOption = document.createElement(`option`)
    newOption.innerText = value
    options_and_refs[value] = newOption
    document.getElementById(`dropdown-category`).appendChild(newOption)
})

console.log(options_and_refs)


// Add submit event listener
document.getElementById(`form`).addEventListener(`submit`, function(event) {
    event.preventDefault()
    getData()
})

async function getData() {
    const queryCategory = document.getElementById(`dropdown-category`).value
    const queryID = document.getElementById(`searchbar`).value
    const url = `https://swapi.dev/api/${queryCategory}/${queryID}`
    console.log(url)

    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Unable to retrieve profile data.`)
        }

        const profile = await response.json()
        console.log(profile)

    } catch (error) { 
        console.log(`ERROR:`, error)
    } finally {
        console.log(`End of request`)
    }

}
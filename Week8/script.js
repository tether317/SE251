let options = [`planets`, `starships`, `vehicles`, `people`, `films`, `species`]; 
       
// Make object containing pairs of option names and references to its option element
    // Assignment instructs to store these references, but I did not end up needing them
let options_and_refs = {}
options.forEach(function(value) {
    const newOption = document.createElement(`option`)
    newOption.textContent = value
    options_and_refs[value] = newOption
    document.getElementById(`dropdown-category`).appendChild(newOption)
})

const output = document.getElementsByClassName(`output`)[0]

// MAIN CODE
document.getElementById(`form`).addEventListener(`submit`, async function(event) {
    event.preventDefault()

    // Reset output for new search
    output.textContent = `Searching...`

    // Get searched profile
    const [status, profile] = await getData()

    // Show error if profile couldn't be retrieved
    if (status == false) {
        output.textContent = profile // profile contains error msg, if any
    }
    else { // Profile was successfully retrieved
        const top_3_fields = Object.entries(profile).slice(0, 3)
        
        output.textContent = ``
        top_3_fields.forEach(function(field, i, arr) {
            const label = field[0]
            const value = field[1]
            
            // Originally tried simply adding newlines between fields but something display-related was causing them to not render; this solution is simpler
            const p = document.createElement(`p`)
            p.style.marginTop = `0.2em`
            p.style.marginBottom = `0.2em`
            p.textContent = `${label}: ${value}`
            output.appendChild(p)
        })
    }

    output.style.display = `block`

})

async function getData() {
    let func_status
    let func_result

    const queryCategory = document.getElementById(`dropdown-category`).value
    const queryID = document.getElementById(`searchbar`).value
    const url = `https://swapi.dev/api/${queryCategory}/${queryID}`

    try {
        const response = await fetch(url)
        if (!response.ok) {
            const errorMsg = `Unable to retrieve profile ${queryID} in ${queryCategory}`
            throw new Error(errorMsg)
        }

        func_status = true
        func_result = await response.json()

    } catch (error) { 
        console.error(error)
        func_status = false
        func_result = error
    } finally {
        console.log(`End of request`)
        return [func_status, func_result]
    }

}
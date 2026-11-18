// JavaScript Document

const regex_name    = /^[a-z-]+$/i                             // a-z case insensitive no spaces or special chars (except hyphens)
const regex_email   = /^(\w|\-|\.)+@[a-z\-]+\.[a-z]{2,6}$/i   // email
const regex_phone   = /^\d{10}$/                              // 10 digits

// input element, error display element, regex to use
const fields_and_feedback = [
    [document.getElementById(`first-name`), document.getElementById(`fn-error`),    regex_name],
    [document.getElementById(`last-name`),  document.getElementById(`ln-error`),    regex_name],
    [document.getElementById(`email`),      document.getElementById(`email-error`), regex_email],
    [document.getElementById(`phone`),      document.getElementById(`phone-error`), regex_phone]
]

function format_phonenumber(phone) {
    if (phone.length != 10) {
        return false
    }
    phone_arr = phone.split(``)
        
    // ### #######
    //    ^ insert a hyphen here 
    phone_arr.splice(3, 0, `-`)
        
    // ###-### ####
    //        ^ insert a hyphen here
    phone_arr.splice(7, 0, `-`)

    // ###-###-####
    return phone_arr.join(``)
}

function add_error_feedback(el_error) {
    el_error.classList.add(`redtext`)
    switch (el_error.id) {
        case `fn-error`:
            el_error.innerText = `* First name must be all letters with no spaces or special characters except hyphen.`
            break
        case `ln-error`:
            el_error.innerText = `* Last name must be all letters with no spaces or special characters except hyphen.`
            break
        case `email-error`:
            el_error.innerText = `* Must be a valid email.`
            break
        case `phone-error`:
            el_error.innerText = `* Please enter your phone number as 10 digits with no formatting.`
            break
    }
}

function remove_error_feedback(el_error) {
    el_error.classList.remove(`redtext`)
    el_error.innerText = ``
}

function regex_compare_strings(string1, string2) {
    // this could be done so much simpler, but this is a regex assignment so...
    
    //      SCRAPPED
    //      note to self: unnecessary escapes can cause issues (d becomes \d which is a code)
                        // make a regex to match string1
                        // let string1_esc = `^`
                        // // string1.split(``).forEach(function(value) {
                        // //     string1_esc += `\\`
                        // //     string1_esc += value
                        // // })
                        // string1_esc += `$`
                        // let regex = new RegExp(string1_esc)


    // adds backslashes to escape special characters (wow, this is unpleasant to look at)
    const string1_esc = string1.replace(/[\.\^\$\*\+\?\(\)\[\{\\\|\^\-\]\\]/g, `\\$&`)

    const regex = new RegExp(`^${string1_esc}$`)

    return regex.test(string2)
}

function validate_everything() {
    let wasProblem = false
    // validate name, email, phone
    fields_and_feedback.forEach(function(field) {
        let el_input    = field[0]
        let el_feedback = field[1]
        let regex       = field[2]
        if (regex.test(el_input.value)) {
            remove_error_feedback(el_feedback)
        }
        else {
            add_error_feedback(el_feedback)
            wasProblem = true
        }
    })

    // some special logic for confirm email
    let email_input = document.getElementById(`email`)
    let confirm_email_input = document.getElementById(`confirm-email`)
    let confirm_email_error = document.getElementById(`confirm-email-error`)
    if (regex_compare_strings(email_input.value, confirm_email_input.value)) {
        confirm_email_error.classList.remove(`redtext`)
        confirm_email_error.innerText = ``
    }
    else {
        confirm_email_error.classList.add(`redtext`)
        confirm_email_error.innerText = `* Emails must match.`
        wasProblem = true
    }

    if (wasProblem == false) {
        // hide form
        document.getElementById(`form`).style.display = `none`
        let results = {
            fName: document.getElementById(`first-name`).value,
            lName: document.getElementById(`last-name`).value,
            email: document.getElementById(`email`).value,
            phone: format_phonenumber(document.getElementById(`phone`).value)
        }
        document.getElementById(`info`).innerText = `${results.fName} ${results.lName}\n${results.email}\n${results.phone}`
        document.getElementById(`confirmation`).style.display = `block`
    }
}
// JavaScript Document

const regex_name = /^[a-z-]+$/i                             // a-z case insensitive no spaces or special chars (except hyphens)
const regex_email = /^(\w|\-|\.)+@[a-z\-]+\.[a-z]{2,6}$/i   // email
const regex_phone = /^\d{10}$/                              // 10 digits

const fields_and_feedback = [
    [document.getElementById(`first-name`), document.getElementById(`fn-error`), regex_name],
    [document.getElementById(`last-name`), document.getElementById(`ln-error`), regex_name],
    [document.getElementById(`email`), document.getElementById(`email-error`), regex_email],
    [document.getElementById(`phone`), document.getElementById(`phone-error`), regex_phone]
]


function add_error_feedback(el_error) {
    el_error.classList.add(`redtext`)
    switch (el_error.id) {
        case `fn-error`:
            el_error.innerText = `First name must be all letters with no spaces or special characters except hyphen.`
            break
        case `ln-error`:
            el_error.innerText = `Last name must be all letters with no spaces or special characters except hyphen.`
            break
        case `email-error`:
            el_error.innerText = `Must be a valid email.`
            break
        case `phone-error`:
            el_error.innerText = `Please enter your phone number as 10 digits with no formatting.`
            break
    }
}

function remove_error_feedback(el_error) {
    el_error.classList.remove(`redtext`)
    el_error.innerText = ``
}

function validate_everything() {
    fields_and_feedback.forEach(function(field) {
        let el_input = field[0]
        let el_feedback = field[1]
        let regex = field[2]
        if (regex.test(el_input.value)) {
            remove_error_feedback(el_feedback)
        }
        else {
            add_error_feedback(el_feedback)
        }
    })

    // some special logic for confirm email
}
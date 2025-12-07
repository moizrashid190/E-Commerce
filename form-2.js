'use strict'

const firstnamefield = document.querySelector('#FirstName');
const lastnamefield = document.querySelector('#LastName');
const emailfield = document.querySelector('#Email');
const passwirdfield = document.querySelector('#Password');
const confirmpasswordfield = document.querySelector('#ConfirmPassword');
const form = document.querySelector('form');
const btn = document.querySelector('button');

btn.addEventListener('click', () => {
    console.log('button has been clicked')
});

form.addEventListener('submit', function(event){
    event.preventDefault();




    console.log(firstnamefield.value);
    console.log(laststnamefield.value);
    console.log(emailfield.value);
    console.log(passwordfield.value);
    console.log(confirmpasswordfield.value);

});
    alert('password not match');

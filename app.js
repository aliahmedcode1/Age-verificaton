var age = +prompt("Please enter your age");


if (age >= 18) {
    console.log('Adult');

}else if (age < 17 && age > 13) {
    console.log('Teenager');

} else if (age <= 13 ) {
    console.log('Child');

}else {
    console.log('Invalid age');
    
}
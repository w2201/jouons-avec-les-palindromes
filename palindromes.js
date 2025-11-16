//étape 1: vérifier qu'une date est valide
//true si l'année est bissextile
function isLeapYear(year) {
    return (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
 
}
  

//nombre de jours max dans un mois donné
function maxDaysInMonth(month, year) {
    switch(month) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            return 31;
        case 4: case 6: case 9: case 11:
            return 30;
        case 2:
            return isLeapYear(year) ? 29 : 28;
        default:
            return 0; //mois invalide
    }
}

//vérifie si une date dd/mm/yyyy est valide
function isValidDate(datestr) {
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (!regex.test(datestr)) return false; //format invalide

        const parts = datestr.split("/");
        const day = Number (parts[0]);
        const month = Number (parts[1]);
        const year = Number (parts[2]);

        if (year <1000 || year > 9999) return false; //année invalide
        if (month < 1 || month > 12) return false; //mois invalide

        const maxDays = maxDaysInMonth(month, year);
        if (day < 1 || day > maxDays) return false; //jour invalide

        return true; //date valide
    }   

    //étape 2 et 4 : palindromes

    //fonction générique pour tester un palindrome
    function isPalindrome(str) {
        const normalized = String(str).toLowerCase();
        const reversed = normalized.split("").reverse().join("");
        return normalized === reversed;
    }
    
    //fonction spécifique aux dd/mm/yyyy
    function isDatePalindrome(datestr) {
        if (!isValidDate(datestr)) {
            return false; //date invalide
        }

        // on enlevè les "/" comme demandé
        const digitsOnly = datestr.split("/").join("");
        return isPalindrome(digitsOnly);
    }
       //étape 3 : prochaines dates palindromes
       //ajoute un zéro devant si nécessaire (1 →  "01")
       function twoDigits (n) {
        const num = Number(n);
        if (num < 10) {
            return "0" + String(num);
        }
        return String(num);
       }
        // formatte un objet Date en dd/mm/yyyy
    function formatDate(dateObj) {
        const day = twoDigits(dateObj.getDate());  
        const month = twoDigits(dateObj.getMonth() + 1); //mois commence à 0    
        const year = String(dateObj.getFullYear());
        return `${day}/${month}/${year}`;                       
    }
    //renvoie les x prochaines dates palindromes 
    function getNextPalindromes(x) {
        const result = [];
        let current = new Date();

        while (result.length < x) {
            current.setDate(current.getDate() + 1); //jour suivant
            const dateStr = formatDate(current);

            if (isDatePalindrome(dateStr)) {
                result.push(dateStr);
            }
        }
        return result;
    }
        // Tests dans la console
        console.log("Test validité date (03/04/2001) :" , isValidDate("03/04/2001")); //true
        console.log("Test palindrome date :", isDatePalindrome ("11/02/2011")); // false
            console.log("Test palindrome date (11/02/2001) : ", isDatePalindrome("11/02/2001")); // true
            console.log("Test palindrome date (03/04/2001):", isDatePalindrome("03/04/2001")); // false

        console.log("Prochaines dates palindromes :", getNextPalindromes(5));

        
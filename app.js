

const generate_btn = document.querySelector('.generate-btn');
const generator_output = document.querySelector('.generator-output');
const symbles_chackbox = document.querySelector('.symbles-chackbox');
const words_chackbox = document.querySelector('.words-chackbox');
const copyBtn = document.querySelector('.generator-copy--btn');




function generatepassword(length, includeLowercase, includeUppercase, includeSymbole, includeNumber) {



    const lowercase = 'qwertyuiopasdfghjklzxcvbnm';
    const uppercase = 'QWERTYUIOPASDFGHJKLZXCVBNM';
    const symbole = '!@#$%^&*()_+=-;:./<>';
    const number = '1234567890';


    let allowedchar = '';
    let password = '';



    allowedchar += includeNumber ? number : '';

    // if (includeNumber) {
    //     allowedchar += number

    // } else {
    //     allowedchar = ''

    // }



    if (length <= 0) {
        console.log('that works')
    }
    if (allowedchar.length === 0) {
        return `(at least 1 one set of cahracters need to be selected)`

    }
    if (words_chackbox.checked) {
        allowedchar += includeLowercase ? lowercase : '';
        allowedchar += includeUppercase ? uppercase : '';

    }
    if (symbles_chackbox.checked) {
        allowedchar += includeSymbole ? symbole : '';


    }





    for (i = 0; i <= length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedchar.length)
        password += allowedchar[randomIndex]


    }

    return password;
}

const Lenght = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeSymbole = true;
const includeNumber = true;





generate_btn.addEventListener('click', () => {
    const password = generatepassword(Lenght,
        includeLowercase,
        includeUppercase,
        includeSymbole,
        includeNumber);

    generator_output.innerHTML = password



})


copyBtn.addEventListener('click', () => {
    const generator_output = document.querySelector('.generator-output').textContent
    console.log(generator_output)
    navigator.clipboard.writeText(generator_output)
    setTimeout(() => {
        copyBtn.textContent = 'copied'

    }, 100)
    setTimeout(() => {
        copyBtn.textContent = 'copy'

    }, 2000)

})









function info(name, age, address, phone) {
    return `Name:${name},Age:${age},Address${address},Phone:${phone}  `

}
console.log(info(' ali', ' 21', ' Tehran, tehranpars', '09193004006'))




function getBrowserName(userAgent) {
    // The order matters here, and this may report false positives for unlisted browsers.

    if (userAgent.includes("Firefox")) {
        // "Mozilla/5.0 (X11; Linux i686; rv:104.0) Gecko/20100101 Firefox/104.0"
        return "Mozilla Firefox";
    } else if (userAgent.includes("SamsungBrowser")) {
        // "Mozilla/5.0 (Linux; Android 9; SAMSUNG SM-G955F Build/PPR1.180610.011) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/9.4 Chrome/67.0.3396.87 Mobile Safari/537.36"
        return "Samsung Internet";
    } else if (userAgent.includes("Opera") || userAgent.includes("OPR")) {
        // "Mozilla/5.0 (Macintosh; Intel Mac OS X 12_5_1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36 OPR/90.0.4480.54"
        return "Opera";
    } else if (userAgent.includes("Edge")) {
        // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36 Edge/16.16299"
        return "Microsoft Edge (Legacy)";
    } else if (userAgent.includes("Edg")) {
        // "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36 Edg/104.0.1293.70"
        return "Microsoft Edge (Chromium)";
    } else if (userAgent.includes("Chrome")) {
        // "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36"
        return "Google Chrome or Chromium";
    } else if (userAgent.includes("Safari")) {
        // "Mozilla/5.0 (iPhone; CPU iPhone OS 15_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6 Mobile/15E148 Safari/604.1"
        return "Apple Safari";
    }
    return "unknown";
}

const browserName = getBrowserName(navigator.userAgent);
console.log(`You are using: ${browserName}`);
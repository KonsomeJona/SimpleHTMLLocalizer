var dictionary = {
    "_": { // when language is not supported
        "hello_world": "Not Translated!"
    },
    "en": {
        "hello_world": "Hello World!"
    },
    "ja": {
        "hello_world": "こんにちは！"
    }
}

class HTMLLocalizer {
    constructor() {
        customElements.define('localized-text', LocalizedTextElement);
    }
}

class LocalizedTextElement extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        var key = this.hasAttribute('key') ? this.getAttribute('key') : ''; 
        var lang = this.hasAttribute('lang') ? this.getAttribute('lang') : getLang();
        this.innerHTML = this.translate(key, lang);
    }

    
    
    translate(key, lang) {
        return (lang in dictionary)?dictionary[lang][key]:dictionary['_'][key];
    }
}

function getLang() {
    var lang = (navigator.languages != undefined)?navigator.languages[0]:navigator.language;
        //check if forcehl is set in localStorage, if so use that instead of the browser language
        if(localStorage.getItem('forcehl') != null){
            lang = localStorage.getItem('forcehl');
        }
        // Ignore country code (example: en-US -> en)
        return lang.split("-")[0];
}

function localizedText(key, lang) {
    var lang = (lang != undefined)?lang:getLang();
    return (lang in dictionary)?dictionary[lang][key]:dictionary['_'][key];
}

window.localizedText = localizedText;
  



new HTMLLocalizer();
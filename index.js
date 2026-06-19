class libraryItem {
    constructor (title, id, isAvaiable) {
        this.title = title;
        this.id = id;
        this.isAvaiable = isAvaiable;

    }
    
checkout () {
if (this.isAvaiable === true) {
    console.log(`${this.title} is avaiable for checkout.`);
}
else {
    console.log(`${this.title} is unavaiable for checkout.`);
}

}
returnItem () {
if (this.isAvaiable === false) {
    console.log(`${this.title} needs to be returned.`);

}
}
}
class book extends libraryItem {
    constructor (title, id, isAvaiable, author, genre){
        super (title, id, isAvaiable);
        this.author = author
        this.genre = genre
    }
}
class dvd extends libraryItem {
    constructor (title, id, isAvaiable, director, duration){
        super (title, id, isAvaiable);
        this.director = director
        this.duration = duration
    }
}
class magazine extends libraryItem {
    constructor (title, id, isAvaiable, issueNumber, publisher){
        super (title, id, isAvaiable);
        this.issueNumber = issueNumber
        this.publisher = publisher
    }
}

let newBook = new book ("Harry Potter", 276, true, "J.K Rowling", "Fantasy");
let newDvd = new dvd ("Tenant", 123, false, "Christopher Nolan", 140);
let newMagazine = new magazine ("Rolling Stones", 786, true, 4, "Penske Media Core");

//newBook.checkout();
//newDvd.checkout();
//newMagazine.checkout();
//newBook.returnItem();
//newDvd.returnItem();
//newMagazine.returnItem();


console.log(newBook.title);
console.log(newDvd.duration + " Minutes ");
console.log(newMagazine.title);

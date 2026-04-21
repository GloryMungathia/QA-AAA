//1. Greeting fallback

function greet(name) {
return name || "Guest";
}
test('returns Guest when name is empty', () => {
// Arrange
const name = "  " ;
// Act
const result =greet(name);
// Assert
expect(result).toBe(Guest);
});

//2. Boolean toggle

function toggle(value) {
return !value;
}

test('toggles boolean value', () => {
// Arrange
const input = 23;
// Act
const result = toggle(value);
// Assert
expect(result).toBe(False);
});

//3. Add item to array

function addItem(arr, item) {
arr.push(item);
return arr;
}
test('adds item to array', () => {
// Arrange
const arr = [1,2,3,4,5];
// Act
const result = addItem(6);
// Assert
expect(result).toEqual(6);
});


//4. Remove item from array

function removeItem(arr, item) {
return arr.filter(i => i !== item);
}
test('removes item from array', () => {
// Arrange
const arr = [1,2,3,4,5,6,7];

// Act
const result = removeItem(5);
// Assert
expect(result).toEqual([1,2,3,4,6,7]);
});


//5. Check password length

function isValidPassword(password) {
return password.length >= 6;
}
test('returns true for valid password length', () => {
// Arrange
const password = "gkuvg.";
// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//EXAMPLES

//Positive Check password length
function isValidPassword(password) {
return password.length >= 6;
}
test("returns true for a valid password",() => {

 //Arrange
 const password =123456;

// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});

//Negative Check password length
function isValidPassword(password) {
return password.length >= 6;
}
test("returns a false for invalid password",() => {

 //Arrange
 const password ="iamn";

// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(false);
});

//Boundary Check password
function isValidPassword(password) {
return password.length >= 6;
}
test("returns true if the password meets the creteria",() => {

 //Arrange
 const password ="jhj789554vgfvhff";

// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});
 
//Edgecase Check password
function isValidPassword(password) {
return password.length >= 6;
}
test("returns true for the  password",() => {

 //Arrange
 const password ="jhj$8954v*gfvhf~f";

// Act
const result = isValidPassword(password);
// Assert
expect(result).toBe(true);
});


//Positive Checks if it is a word 
function containsWord(sentence, word) {
return sentence.includes(word);
}
test("returns true if it is a word in the sentence",() => {

 //Arrange
 const sentence ="It is fun do o learn QA";
 const word = "learn"
// Act
const result = containsWord(sentence,word);
// Assert
expect(result).toBe(true);
});

//Negative Checks if it is a word
function containsWord(sentence, word) {
return sentence.includes(word);
}
test("returns false if it is not a word in the sentence",() => {

 //Arrange
 const sentence ="Come we go out";
 const word = "learn"
// Act
const result = containsWord(sentence,word);
// Assert
expect(result).toBe(false);
});

//Boundary check if it is a word
function containsWord(sentence, word) {
return sentence.includes(word);
}
test("returns true if it is  a word in the sentence ",() => {

 //Arrange
 const word ="fun";
 const sentence ="QA is fun"

// Act
const result = containsWord(sentence,word);
// Assert
expect(result).toBe(true);
});

//Edgecase check if it is a word

function containsWord(sentence, word) {
return sentence.includes(word);
}
test("returns false if it is not a word in the sentence",() => {

 //Arrange
 const sentence ="QA is fun to read! and learn";
 const word ="read!"
// Act
const result = containsWord(sentence,word);
// Assert
expect(result).toBe(false);
});

//Positive test forarray
function addItem(arr, item) {
arr.push(item);
return arr;
}
test("Adds a string to an array", () =>{
//Arrange 
const arr =["a","b","c","d"]
const item ="f"

//Act
const result=addItem(arr, item)

//Assert
expect(result).toBe("a","b","c","d","f")
})
//Negative test for array
function addItem(arr, item) {
arr.push(item); return arr;
}
test('the strting is not able to be added in the array', () => {
// Arrange
const arr = ["car","shoes","people"];
const item = "country";
// Act
const result = addItem(arr, item);
// Assert
expect(result).not.toBe(["car","shoes","people"]);
});


//Boundary test case on adding items
function addItem(arr, item) {
arr.push(item); return arr;
}
test('adding an item to an empty array', () => {
// Arrange
const arr = [];
const item = "colour";
// Act
const result = addItem(arr, item);
// Assert
expect(result).toBe(["colour"]);
});



//adding item edge test case
function addItem(arr, item) {
arr.push(item); return arr;
}
test('adding a null value as an element', () => {
// Arrange
const arr = [10];
const item = null;
// Act
const result = addItem(arr, item);
// Assert
expect(result).toBe([10, null]);
});








// Working out Math operations
function mathOperations(num1,num2,num3){
return num1*num2/num3;    
}
test("multiply two numbers first then divide by the third number",() =>{
//Arrange
const num1= 5;
const num2= 6;
const num3= 3;

//Act
const result= mathOperations(num1,num2,num3,);

//Assert
expected(result).toBe(10);
});






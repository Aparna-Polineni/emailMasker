function maskEmail(email){
  let index,orgDomain, mask,star,maskedStars;
  // find the index of @ using indexOf 
  index = email.indexOf("@");
  // store the email domain
  orgDomain = email.slice(index, email.length);
  // select the part of the string in the mail that should be masked
  mask = email.slice(1,index-1);
  star = "*";
  // replace the masked section with asterisks
  maskedStars = star.repeat(mask.length);
  // return the whole email asfter masking
  return email.replace(mask,maskedStars);
  
}
let email;
email = "fun@abc.com";
console.log(maskEmail("apple.pie@example.com"));
console.log(maskEmail("freecodecamp@example.com"));
console.log(maskEmail("info@test.dev"));
console.log(maskEmail("user@domain.org"));
console.log(maskEmail(email));
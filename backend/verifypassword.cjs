// Node script to verify a plain password against a bcrypt hash
// usage: node verifyPassword.js <candidatePassword> "<hash>"

const bcrypt = require("bcryptjs");

const [,, candidate, hash] = process.argv;

if (!candidate || !hash) {
  console.error("Usage: node verifyPassword.js <candidatePassword> \"<hash>\"");
  process.exit(1);
}

bcrypt.compare(candidate, hash)
  .then(result => {
    console.log(result ? "MATCH: candidate password is correct" : "NO MATCH: candidate password is incorrect");
    process.exit(0);
  })
  .catch(err => {
    console.error("Error:", err);
    process.exit(2);
  });

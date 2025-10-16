// genHash.cjs — Generate a new bcrypt hash for a password
const bcrypt = require("bcryptjs");

const [, , plain] = process.argv;

if (!plain) {
  console.error("Usage: node genHash.cjs <newPassword>");
  process.exit(1);
}

bcrypt.hash(plain, 10).then(hash => {
  console.log(`✅ New bcrypt hash for "${plain}":\n`);
  console.log(hash);
});

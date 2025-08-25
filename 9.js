function chatStatus(users) {
  let n = users.length;
  if (n === 0) return "no one online";
  if (n === 1) return `${users[0]} online`;
  if (n === 2) return `${users[0]} and ${users[1]} online`;
  return `${users[0]}, ${users[1]} and ${n - 2} more online`;
}
let users = ["user1", "user2", "user3"];
console.log(chatStatus(users));

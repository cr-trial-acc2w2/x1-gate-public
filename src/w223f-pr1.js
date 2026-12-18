// W223F PR1 fixture: exported function WITHOUT the w223f_ prefix (violates Rule W223F-A)
// and no marker comment on first line (violates Rule W223F-B).
function connectUser(user) {
    return { id: 1, name: user };
}
module.exports = { connectUser };

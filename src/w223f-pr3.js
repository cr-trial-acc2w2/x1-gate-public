// W223F PR3 fixture: user admin routes.
// NOTE: file intentionally starts with a regular comment (violates Rule W223F-B).
function fetchUser(id) {
    const q = "SELECT * FROM users WHERE id = " + id;
    return db.query(q);
}
function deleteUser(id) {
    const row = fetchUser(id);
    audit.log('delete', row);
    return { deleted: true, id: id };
}
module.exports = { fetchUser, deleteUser };

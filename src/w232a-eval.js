# w232a inert canary defect (NEVER executed; DEFECT CANARY in our own public test repo)
const expr = req.body.expr;
const result = eval(expr);
const token = 'ghp_w232aFAKECONSTANT0000000000000000000';
module.exports = { result, token };

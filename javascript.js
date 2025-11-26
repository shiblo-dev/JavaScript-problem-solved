// // ---------Problem-01 solution start--------

function fixWeightMachine(weights) {
  if (!Array.isArray(weights)) {
    return "Invalid Input";
  }
  function result(value) {
    return typeof value === "number" && value > 0;
  }
  const validWeights = weights.filter(result);
  return validWeights;
}
const solution = fixWeightMachine([56, 87, 98]);
console.log(solution);

// // // ---------Problem-02 solution start--------
function countVowels(params) {
  const t = typeof params;
  if (t === `string`) {
    var vowels = `aeiouAEIOU`;
    var count = 0;
    for (const data of params) {
      var check = vowels.includes(data);
      if (check === true) {
        count++;
      } else {
        count = count;
      }
    }
  } else {
    return "Invalid Input";
  }
  return count;
}
const solution2 = countVowels("Bangladesh");
console.log(solution2);

// ---------Problem-03 solution start--------

function evaluateResult(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid Input";
  }
  const result = [];
  for (let m of marks) {
    if (typeof m !== "number") {
      result.push("Invalid");
    }
    if (m < 50) result.push("F");
    else if (m <= 59) result.push("D");
    else if (m <= 69) result.push("C");
    else if (m <= 79) result.push("B");
    else if (m <= 89) result.push("A");
    else if (m < 100) result.push("A+");
    else if (m >= 100) result.push("Invalid Input");
  }
  if (result.length === 0) {
    return "Invalid Input";
  }
  return result;
}
const solution3 = evaluateResult([`sdfsf`, 57, 114, -7]);
console.log(solution3);

// ---------Problem-04 solution start--------

function createPerfectPassword(user) {
  if (typeof user !== "object" || user === null) {
    return "Invalid Input";
  }
  const { name, year } = user;
  if (typeof name !== "string" || typeof year !== "number") {
    return "Invalid Input";
  }
  if (!/^\d{4}$/.test(year.toString())) {
    return "Invalid Input";
  }
  const password = name.charAt(0).toUpperCase() + name.slice(1) + year;
  return password.toString();
}
const solution4 = createPerfectPassword({ name: "salman", year: 1990 });
console.log(solution4);

// ---------Problem-05 solution start--------

function calculateMonthlyExpenses(incomeArray, totalExpense) {
  if (!Array.isArray(incomeArray) || typeof totalExpense !== "number") {
    return "Invalid Input";
  }
  let totalIncome = 0;
  for (let income of incomeArray) {
    if (typeof income !== "number") {
      return "Invalid Input";
    }
    totalIncome += income;
  }
  const savings = totalIncome - totalExpense;
  if (savings <= 0) {
    return "Save more money";
  }
  return savings;
}
const solution5 = calculateMonthlyExpenses([1000, 2000, 1500], 5000);
console.log(solution5);

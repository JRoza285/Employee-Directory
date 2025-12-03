import express from "express";
const app = express();
export default app;
import employees from "#db/employees";

app.route("/").get((req, res) => {
    res.send("Hello employees!")
});

app.route("/employees").get((req, res) => {
    res.send(employees);
});



app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  const employee = employees[randomIndex];
  console.log(randomIndex)
  return res.send(employee);
});



app.route("/employees/:id").get((req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).send("there is no employee with that index")
    }
    return res.send(employee);
});
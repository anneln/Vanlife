import { Fragment } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const monthlyIncome = [
  { month: "Jul", amount: 4000 },
  { month: "Aug", amount: 1400 },
  { month: "Sep", amount: 2900 },
  { month: "Oct", amount: 2650 },
  { month: "Nov", amount: 1550 },
  { month: "Dec", amount: 550 },
];

const transactions = [
  { id: 1, amount: 720, date: "1/12/22" },
  { id: 2, amount: 560, date: "10/11/22" },
  { id: 3, amount: 980, date: "23/11/22" },
];

const chartData = monthlyIncome.map((item, index) => ({
  ...item,
  fill: index >= monthlyIncome.length - 2 ? "#ff8c38" : "#ffead0",
}));

export default function Income() {
  let total = 0;
  for (const t of transactions) {
    total = total + t.amount;
  }
  return (
    <Fragment>
      <div className="page">
        <h1>Income</h1>
        <p>
          Last <u>30 days</u>
        </p>
        <h2 className="income-total">${total.toLocaleString("en-US")}</h2>
        <figure>
          <div
            role="img"
            aria-label="Bar chart of monthly income from July to December"
          >
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={chartData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <Bar dataKey="amount" barSize={40} radius={[4, 4, 0, 0]} />
                <YAxis
                  type="number"
                  domain={[0, 5000]}
                  ticks={[0, 1000, 2000, 3000, 4000, 5000]}
                  tickFormatter={(v) => (v === 0 ? "$0" : `$${v / 1000}k`)}
                  axisLine={false}
                  tickLine={false}
                />
                <CartesianGrid strokeDasharray="8 12" vertical={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </figure>
        <table className="visually-hidden">
          <caption>Monthly income</caption>
          <thead>
            <tr>
              <th scope="col">Month</th>
              <th scope="col">Income</th>
            </tr>
          </thead>
          <tbody>
            {monthlyIncome.map((m) => (
              <tr key={m.month}>
                <td>{m.month}</td>
                <td>${m.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="transactions-header">
          <h3>Your transactions ({transactions.length})</h3>
          <p>
            Last <u>30 days</u>
          </p>
        </div>

        {transactions.map((t) => (
          <div key={t.id} className="transaction-card">
            <h3>${t.amount}</h3>
            <p>{t.date}</p>
          </div>
        ))}
      </div>
    </Fragment>
  );
}

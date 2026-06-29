import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const Gradebook = () => {
  const data = [
    { assignment: 'Assign 1', actual: 85, predicted: 82, plagiarism: 5 },
    { assignment: 'Assign 2', actual: 92, predicted: 90, plagiarism: 3 }
  ];

  return (
    <div>
      <h3>Gradebook - Overall Performance</h3>
      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="assignment" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="actual" stroke="#FF6600" name="Actual Marks" />
        <Line type="monotone" dataKey="predicted" stroke="#FF8C00" name="Predicted" />
      </LineChart>
      <table>
        <tr><th>Assignment</th><th>Marks</th><th>Plagiarism %</th><th>Remarks</th></tr>
        {data.map(d => (
          <tr><td>{d.assignment}</td><td>{d.actual}</td><td>{d.plagiarism}%</td><td>Good work</td></tr>
        ))}
      </table>
    </div>
  );
};
